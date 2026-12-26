import * as THREE from 'three'
import { KEYS, PLATE_Y } from './layout.js'
import { shine } from './light.js'
import { softBox } from './shapes.js'

const CROSS = '#f2f2f2'

/** One switch per key: a black block with a white cross. */
export function createSwitches() {
  const group = new THREE.Group()
  group.name = 'switches'
  const parts = [
    [softBox(0.56, 0.16, 0.56, 0.03), 0.06, '#0d0d10'],
    [softBox(0.42, 0.14, 0.42, 0.03), 0.18, '#141418'],
    [new THREE.BoxGeometry(0.2, 0.12, 0.07), 0.3, CROSS],
    [new THREE.BoxGeometry(0.07, 0.12, 0.2), 0.3, CROSS],
  ]
  const place = new THREE.Matrix4()
  for (const [geometry, y, color] of parts) {
    const material = new THREE.MeshStandardMaterial({ color, roughness: 0.5 })
    if (color === CROSS) shine(material, 'outgoingLight += 0.32;') // stays white in the dark
    const mesh = new THREE.InstancedMesh(geometry, material, KEYS.length)
    KEYS.forEach((key, i) => mesh.setMatrixAt(i, place.makeTranslation(key.x, PLATE_Y + y, key.z)))
    group.add(mesh)
  }
  return group
}
