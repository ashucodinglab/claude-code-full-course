import * as THREE from 'three'

/** Points of a rounded rectangle, counter-clockwise seen from +z of its own plane. */
export function roundedRect(halfW, halfH, radius, steps = 5) {
  const points = []
  const corners = [
    [halfW - radius, halfH - radius, 0],
    [-halfW + radius, halfH - radius, 1],
    [-halfW + radius, -halfH + radius, 2],
    [halfW - radius, -halfH + radius, 3],
  ]
  for (const [cx, cy, quarter] of corners) {
    for (let i = 0; i <= steps; i++) {
      const a = (quarter + i / steps) * (Math.PI / 2)
      points.push([cx + radius * Math.cos(a), cy + radius * Math.sin(a)])
    }
  }
  return points
}

/** A box with small round edges. */
export function softBox(w, h, d, r = 0.05) {
  const shape = new THREE.Shape(roundedRect(w / 2 - r, d / 2 - r, Math.min(r, w / 4), 3).map(([x, y]) => new THREE.Vector2(x, y)))
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: h - 2 * r, bevelSize: r, bevelThickness: r, bevelSegments: 3 })
  geometry.rotateX(-Math.PI / 2)
  geometry.computeBoundingBox()
  const { min, max } = geometry.boundingBox
  geometry.translate(0, -(min.y + max.y) / 2, 0)
  return geometry
}

/** Collects triangles with their own normals. */
export class MeshBuilder {
  positions = []
  normals = []

  triangle(points, normals) {
    const [a, b, c] = points
    const face = new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(c, a))
    const flip = face.dot(normals[0]) + face.dot(normals[1]) + face.dot(normals[2]) < 0
    for (const i of flip ? [0, 2, 1] : [0, 1, 2]) {
      this.positions.push(points[i].x, points[i].y, points[i].z)
      this.normals.push(normals[i].x, normals[i].y, normals[i].z)
    }
  }

  build() {
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(this.positions, 3))
    geometry.setAttribute('normal', new THREE.Float32BufferAttribute(this.normals, 3))
    return geometry
  }
}
