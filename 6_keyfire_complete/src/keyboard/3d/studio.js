import * as THREE from 'three'
import { light } from './light.js'
import { LAMP } from './floor.js'

const glow = (value) => new THREE.MeshBasicMaterial({ color: new THREE.Color(value * 0.92, value, value * 1.14), side: THREE.DoubleSide })

/** A dark room with a few soft, slightly blue lamps. The metal reflects this room. */
export function createReflections(renderer) {
  const room = new THREE.Scene()
  room.background = new THREE.Color(0.02, 0.026, 0.042)
  const lamp = (value, w, h, x, y, z) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), glow(value))
    mesh.position.set(x, y, z)
    mesh.lookAt(0, 0, 0)
    room.add(mesh)
  }
  lamp(2.2, 9, 3, 0, 9, 7) // front, above
  lamp(1.1, 10, 3, 0, 7, -9) // behind
  lamp(1.6, 3, 5, -10, 4, 1) // left
  lamp(1.6, 3, 5, 10, 4, 1) // right
  lamp(0.9, 14, 3, 0, 1, 11) // low front, so that the front is not black

  const generator = new THREE.PMREMGenerator(renderer)
  const target = generator.fromScene(room, 0.05)
  generator.dispose()
  return target.texture
}

/** Weak cool light from above, and coloured lamps that only touch the edges of the metal. */
export function createLights() {
  const group = new THREE.Group()
  const above = new THREE.DirectionalLight('#aebfe6', 0.55)
  above.position.set(-3, 9, 6)
  group.add(above)
  for (const [side, color] of [[-1, light.uFrom], [1, light.uTo]]) {
    for (const [strength, y, z] of [[20, -0.2, 6.8], [10, LAMP.y, LAMP.z]]) {
      const lamp = new THREE.PointLight('#ffffff', strength, 0, 2)
      lamp.color = color.value // follows the chosen light
      lamp.position.set(side * 6.6, y, z)
      group.add(lamp)
    }
  }
  return group
}
