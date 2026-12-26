import * as THREE from 'three'
import { KEYS, PLATE_Y } from './layout.js'
import { roundedRect } from './shapes.js'

const path = (points, dx = 0, dy = 0) => points.map(([x, y]) => new THREE.Vector2(x + dx, y + dy))

/** A thin sheet with one hole per key. */
export function createSteelPlate() {
  const group = new THREE.Group()
  group.name = 'steel plate'
  const shape = new THREE.Shape(path(roundedRect(8.1, 3.1, 0.06, 2)))
  for (const { x, z, width } of KEYS) {
    shape.holes.push(new THREE.Path(path(roundedRect(width / 2 - 0.09, 0.41, 0.04, 2), x, -z)))
  }
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.05, bevelEnabled: false })
  geometry.rotateX(-Math.PI / 2)
  geometry.translate(0, PLATE_Y - 0.05, 0)
  group.add(new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: '#2a2c32', metalness: 0.9, roughness: 0.4 })))
  return group
}
