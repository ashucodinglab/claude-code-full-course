import * as THREE from 'three'
import { CASE } from './layout.js'
import { MeshBuilder, roundedRect } from './shapes.js'

// The block is described by its flat sides. Each side is a plane; the block is what lies behind all of them.
// So all corners fit exactly, and every edge can get the same small rounding.

const v = (x, y, z) => new THREE.Vector3(x, y, z)
const EPS = 1e-4
const SLOT_DEPTH = 0.3

function plane(name, normal, through) {
  const n = normal.clone().normalize()
  return { name, n, d: n.dot(through) }
}

function mainPlanes() {
  const { halfWidth: w, back, front, bottom, corner: c, slopeTop, slopeDrop } = CASE
  const edge = 0.36 // the wide soft edge between the top and the outside
  const drop = 0.32
  const run = front - slopeTop
  return [
    plane('top', v(0, 1, 0), v(0, 0, 0)),
    plane('bottom', v(0, -1, 0), v(0, bottom, 0)),
    plane('front', v(0, 0, 1), v(0, 0, front)),
    plane('back', v(0, 0, -1), v(0, 0, back)),
    plane('slope', v(0, run, slopeDrop), v(0, 0, slopeTop)),
    ...[-1, 1].flatMap((s) => [
      plane(s < 0 ? 'left' : 'right', v(s, 0, 0), v(s * w, 0, 0)),
      plane('sideEdge', v(s * drop, edge, 0), v(s * (w - edge), 0, 0)),
      plane('frontCorner', v(s, 0, 1), v(s * (w - c), 0, front)),
      plane('backCorner', v(s, 0, -1), v(s * (w - c), 0, back)),
    ]),
  ]
}

function basis(n) {
  const u = Math.abs(n.y) > 0.9 ? v(1, 0, 0).addScaledVector(n, -n.x).normalize() : v(0, 1, 0).cross(n).normalize()
  return { u, w: n.clone().cross(u) }
}

/** The outline of one side: a big square, cut by all the other planes. */
function outline(side, planes) {
  const { u, w } = basis(side.n)
  const centre = side.n.clone().multiplyScalar(side.d)
  let points = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) =>
    centre.clone().addScaledVector(u, a * 60).addScaledVector(w, b * 60),
  )
  for (const other of planes) {
    if (other === side || points.length === 0) continue
    const next = []
    points.forEach((p, i) => {
      const q = points[(i + 1) % points.length]
      const a = other.n.dot(p) - other.d
      const b = other.n.dot(q) - other.d
      if (a <= EPS) next.push(p)
      if ((a < -EPS && b > EPS) || (a > EPS && b < -EPS)) next.push(p.clone().lerp(q, a / (a - b)))
    })
    points = next
  }
  return points.filter((p, i) => p.distanceTo(points[(i + 1) % points.length]) > EPS)
}

/** One extra narrow plane along every edge makes it look round. */
function edgePlanes(main, size) {
  const edges = []
  const sides = main.map((side) => ({ side, points: outline(side, main) }))
  for (let i = 0; i < sides.length; i++) {
    for (let j = i + 1; j < sides.length; j++) {
      const shared = sides[i].points.filter((p) => sides[j].points.some((q) => p.distanceTo(q) < 0.002))
      if (shared.length < 2) continue
      const [a, b] = [sides[i].side, sides[j].side]
      const n = a.n.clone().add(b.n).normalize()
      const soft = /Edge|back/.test(a.name + b.name) ? size * 2 : size
      const cut = soft * Math.sin(a.n.angleTo(b.n) / 2)
      edges.push({ n, d: n.dot(shared[0]) - cut, edge: true })
    }
  }
  return edges
}

// Slanted openings -----------------------------------------------------------

/** Outline of one slot: a slanted bar with round corners. `lean` moves the top sideways. */
function slotOutline(cx, cy, width, height, lean, grow = 0) {
  return roundedRect(width / 2 + grow, height / 2 + grow, 0.07, 3).map(([x, y]) => [cx + x + (lean * y) / height, cy + y])
}

function slotsFor(side) {
  if (side.name === 'front') {
    return [-1, 1].flatMap((s) =>
      Array.from({ length: 7 }, (_, i) => ({ x: s * (2.437 + i * 0.8), y: -0.92, width: 0.34, height: 0.65, lean: -s * 0.42 })),
    )
  }
  if (side.name === 'left' || side.name === 'right') {
    // On both sides the top of a slot points to the back
    const lean = side.name === 'left' ? -0.42 : 0.42
    return Array.from({ length: 8 }, (_, i) => ({ x: (i - 3.5) * 0.72, y: -0.92, width: 0.3, height: 0.66, lean }))
  }
  return []
}

// ----------------------------------------------------------------------------

export function createCaseGeometry() {
  const main = mainPlanes()
  const planes = [...main, ...edgePlanes(main, 0.05)]
  const mesh = new MeshBuilder()
  const panels = new MeshBuilder() // what you see at the end of each slot

  for (const side of planes) {
    const points = outline(side, planes)
    if (points.length < 3) continue

    if (side.edge) {
      // Rounded edge: at each point take the direction of the flat side it touches
      const normals = points.map((p) => main.find((m) => Math.abs(m.n.dot(p) - m.d) < 0.001)?.n ?? side.n)
      for (let i = 1; i < points.length - 1; i++) {
        mesh.triangle([points[0], points[i], points[i + 1]], [normals[0], normals[i], normals[i + 1]])
      }
      continue
    }

    const { u, w } = basis(side.n)
    const origin = side.n.clone().multiplyScalar(side.d)
    const to3 = ([a, b], depth = 0) => origin.clone().addScaledVector(u, a).addScaledVector(w, b).addScaledVector(side.n, -depth)
    const to2 = (p) => new THREE.Vector2(u.dot(p), w.dot(p))

    // Openings: [outline at the surface, outline inside, depth]
    const openings = slotsFor(side).map((s) => ({
      outer: slotOutline(s.x, s.y, s.width, s.height, s.lean, 0.05),
      inner: slotOutline(s.x, s.y, s.width, s.height, s.lean),
      depth: SLOT_DEPTH,
      floor: panels,
    }))
    if (side.name === 'top') {
      const { x, back, front, floor } = CASE.well
      // In the plane of the top, the second direction is -z
      const rect = (grow) => roundedRect(x + grow, (front - back) / 2 + grow, 0.08, 3).map(([a, b]) => [a, b - (front + back) / 2])
      openings.push({ outer: rect(0.04), inner: rect(0), depth: -floor, floor: mesh })
    }

    const contour = points.map(to2)
    const holes = openings.map((o) => o.outer.map(([a, b]) => new THREE.Vector2(a, b)))
    const all = [...contour, ...holes.flat()]
    for (const face of THREE.ShapeUtils.triangulateShape(contour, holes)) {
      mesh.triangle(face.map((i) => to3([all[i].x, all[i].y])), [side.n, side.n, side.n])
    }

    for (const { outer, inner, depth, floor } of openings) {
      const lip = 0.05
      const n = outer.length
      const inward = inner.map((_, i) => {
        const [ax, ay] = inner[(i + n - 1) % n]
        const [bx, by] = inner[(i + 1) % n]
        return u.clone().multiplyScalar(-(by - ay)).addScaledVector(w, bx - ax).normalize()
      })
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n
        const wall = [inward[i], inward[j]]
        const quads = [
          [to3(outer[i]), to3(outer[j]), to3(inner[j], lip), to3(inner[i], lip), side.n, side.n, wall[1], wall[0]],
          [to3(inner[i], lip), to3(inner[j], lip), to3(inner[j], depth), to3(inner[i], depth), wall[0], wall[1], wall[1], wall[0]],
        ]
        for (const [a, b, c, d, na, nb, nc, nd] of quads) {
          mesh.triangle([a, b, c], [na, nb, nc])
          mesh.triangle([a, c, d], [na, nc, nd])
        }
      }
      const flat = inner.map(([a, b]) => new THREE.Vector2(a, b))
      for (const face of THREE.ShapeUtils.triangulateShape(flat, [])) {
        floor.triangle(face.map((i) => to3(inner[i], depth)), [side.n, side.n, side.n])
      }
    }
  }
  return { body: mesh.build(), panels: panels.build() }
}
