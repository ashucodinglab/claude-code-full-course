import * as THREE from 'three'
import { BOARD_Y } from './layout.js'
import { shine } from './light.js'
import { softBox } from './shapes.js'

// The biggest bright area: it shines strongly but evenly, so that it does not blind
const BOARD_LIGHT = `
  float w = min(1.0, wave(at.x, at.z) + rings(at.xz));
  outgoingLight += step(0.02, own.y) * (lightColor(at.x) * (0.72 + 0.4 * w));
`

/** A flat board under everything. The light of the keys comes from here. */
export function createLightBoard() {
  const group = new THREE.Group()
  group.name = 'light board'
  const board = new THREE.Mesh(softBox(16.2, 0.06, 6.2, 0.02), shine(new THREE.MeshStandardMaterial({ color: '#30323a', roughness: 0.7 }), BOARD_LIGHT))
  board.position.y = BOARD_Y
  group.add(board)
  return group
}
