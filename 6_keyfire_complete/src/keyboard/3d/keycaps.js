import * as THREE from 'three'
import { KEYS, KEY_BASE, KEY_HEIGHT, KNOB } from './layout.js'
import { roundedRect } from './shapes.js'
import { createLegends } from './legends.js'
import { shine } from './light.js'

// The outline of a cap from the foot to the top: [inset, height, corner radius]
const PROFILE = [
  [0.015, 0, 0.07],
  [0.022, 0.06, 0.08],
  [0.068, 0.24, 0.12],
  [0.108, 0.4, 0.16],
  [0.124, 0.464, 0.18],
  [0.1435, 0.505, 0.19],
  [0.175, 0.536, 0.2],
  [0.21, 0.554, 0.2],
  [0.245, KEY_HEIGHT, 0.19],
]
const HOLLOW = 0.045
const EDGE = 0.245

// Strong light at the foot of a cap, gone at the top
const FOOT_LIGHT = `
  float up = max(0.0, own.y) / ${KEY_HEIGHT};
  outgoingLight *= mix(0.2, 1.0, smoothstep(0.1, 0.85, up)); // little light from above gets between the keys
  outgoingLight += keyLight(at) * 1.3 * exp(-pow(up / 0.42, 1.6));
`
const LETTER_LIGHT = `
  vec3 lit = keyLight(at);
  outgoingLight = lit * 1.0 + 0.16 * (0.5 + max(lit.r, max(lit.g, lit.b)));
`

/** Height of the slightly hollow top at a place on the cap. */
function topHeight(x, z, width) {
  // On a wide key only the two ends rise; between them the hollow stays the same
  const u = Math.min(1, Math.max(0, Math.abs(x) - (width / 2 - 0.5)) / (0.5 - EDGE))
  const v = Math.min(1, Math.abs(z) / (0.5 - EDGE))
  return KEY_HEIGHT - HOLLOW * (1 - u ** 4) * (1 - v * v)
}

function capGeometry(width) {
  const rings = PROFILE.map(([inset, y, radius]) =>
    roundedRect(width / 2 - inset, 0.5 - inset, radius).map(([x, z]) => [x, y, z]),
  )
  const edge = rings.at(-1)
  for (const s of [0.92, 0.8, 0.6, 0.4, 0.2, 0]) {
    rings.push(
      edge.map(([x, , z]) => {
        // On wide keys the hollow keeps its shape near the ends
        const core = Math.max(0, width / 2 - 0.5)
        const cx = Math.sign(x) * core
        const px = Math.abs(x) > core ? cx + (x - cx) * s : x * s
        return [px, topHeight(px, z * s, width), z * s]
      }),
    )
  }

  const n = edge.length
  const position = rings.flat(2)
  const index = []
  for (let r = 0; r < rings.length - 1; r++) {
    for (let i = 0; i < n; i++) {
      const a = r * n + i
      const b = r * n + ((i + 1) % n)
      index.push(a, a + n, b, b, a + n, b + n)
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3))
  geometry.setIndex(index)
  geometry.computeVertexNormals()
  return geometry
}

/** A small sheet that follows the hollow top and carries the letter. */
function legendGeometry([u, v, w, h], width) {
  const size = 0.52
  const geometry = new THREE.PlaneGeometry(size, size, 6, 6)
  const position = geometry.attributes.position
  const uv = geometry.attributes.uv
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i)
    const z = -position.getY(i)
    position.setXYZ(i, x, topHeight(x, z, width) + 0.004, z)
    uv.setXY(i, u + uv.getX(i) * w, v + uv.getY(i) * h)
  }
  geometry.computeVertexNormals()
  return geometry
}

function createKnob(metal) {
  const knob = new THREE.Group()
  knob.name = 'knob'
  knob.position.set(KNOB.x, KEY_BASE - 0.16, KNOB.z)

  // Fine ribs around the side
  const ribs = 40
  const outline = Array.from({ length: ribs * 4 }, (_, i) => {
    const a = (i / (ribs * 4)) * Math.PI * 2
    const r = i % 4 < 2 ? 0.475 : 0.445
    return new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r)
  })
  const body = new THREE.ExtrudeGeometry(new THREE.Shape(outline), { depth: 0.67, bevelEnabled: false })
  body.rotateX(-Math.PI / 2)
  const top = new THREE.LatheGeometry(
    [[0.45, 0.66], [0.45, 0.69], [0.435, 0.712], [0.415, 0.72], [0.4, 0.712], [0, 0.712]].map(([x, y]) => new THREE.Vector2(x, y)),
    48,
  )
  const mark = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.012, 0.035), new THREE.MeshBasicMaterial({ color: '#e8e8ec' }))
  mark.position.set(0.24, 0.717, 0.07)
  mark.rotation.y = -0.38
  knob.add(new THREE.Mesh(body, metal), new THREE.Mesh(top, metal), mark)
  return knob
}

export function createKeycaps() {
  const group = new THREE.Group()
  group.name = 'keycaps'

  const black = shine(new THREE.MeshStandardMaterial({ color: '#141519', roughness: 0.5 }), FOOT_LIGHT)
  const grey = shine(new THREE.MeshStandardMaterial({ color: '#8a909c', roughness: 0.55 }), FOOT_LIGHT)
  const { texture, cells } = createLegends(KEYS.map((key) => key.label).filter((label) => label !== 'SPACE'))
  const letters = shine(new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }), LETTER_LIGHT)
  const line = shine(new THREE.MeshBasicMaterial(), LETTER_LIGHT)

  const caps = {}
  for (const { label, width, x, z, grey: isGrey } of KEYS) {
    const key = new THREE.Group()
    key.name = `key ${label}`
    key.position.set(x, KEY_BASE, z)
    caps[width] ??= capGeometry(width)
    key.add(new THREE.Mesh(caps[width], isGrey ? grey : black))
    if (label === 'SPACE') {
      const mark = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.008, 0.04), line)
      mark.position.y = topHeight(0, 0, width) + 0.002
      key.add(mark)
    } else {
      key.add(new THREE.Mesh(legendGeometry(cells[label], width), letters))
    }
    group.add(key)
  }

  group.add(createKnob(new THREE.MeshStandardMaterial({ color: '#3a3c44', metalness: 0.4, roughness: 0.45 })))
  return group
}
