import * as THREE from 'three'
import { KEYS, KEY_BASE, KEY_HEIGHT } from './layout.js'
import { light, RINGS } from './light.js'
import { Calm } from './motion.js'

const DEPTH = 0.2
const SHORTEST = 0.15 // seconds a key stays down at least, so that a short tap is visible
const DOWN = 55
const UP = 20
const HALF_WAY_UP = new THREE.Plane(new THREE.Vector3(0, 1, 0), -(KEY_BASE + KEY_HEIGHT / 2))

/** Lets the keycaps go down and up, and sends a ring of light out from each pressed key. */
export function createKeyPress(keycaps) {
  const keys = keycaps.children.filter((child) => child.name.startsWith('key '))
  const moving = new Map() // key -> { height, held, until }
  const place = new THREE.Vector3()
  const ray = new THREE.Raycaster()
  const back = new THREE.Matrix4()
  let next = 0

  /** first or last key with this label: there are two SHIFT, CTRL and CMD */
  const find = (label, last) => keys[last ? 'findLast' : 'find']((key) => key.name === `key ${label}`)

  function sendRing(key, still) {
    key.getWorldPosition(place)
    light.uRings.value[next].set(place.x, place.z, still ? -1 : 0.001, 1)
    next = (next + 1) % RINGS
  }

  return {
    find,
    press(key, still) {
      const state = moving.get(key) ?? { height: new Calm(0, DOWN) }
      Object.assign(state, { held: true, until: SHORTEST })
      moving.set(key, state)
      sendRing(key, still)
    },
    release(key) {
      const state = moving.get(key)
      if (state) state.held = false
    },
    releaseAll: () => moving.forEach((state) => (state.held = false)),

    step(seconds, still) {
      for (const [key, state] of moving) {
        state.until -= seconds
        const down = state.held || state.until > 0
        const depth = still ? state.height.set(down ? 1 : 0) : state.height.step(down ? 1 : 0, seconds, down ? DOWN : UP)
        key.position.y = KEY_BASE - DEPTH * depth
        if (!down && depth === 0) moving.delete(key)
      }
      for (const ring of light.uRings.value) {
        if (ring.z > 0) ring.z += seconds
        if (ring.z > 1.6 || (ring.z < 0 && !moving.size)) ring.w = ring.z = 0
      }
    },
    isMoving: () => moving.size > 0,

    /** The key under a point of the window (-1 to 1), or undefined. */
    keyAt(point, camera) {
      ray.setFromCamera(point, camera)
      const hit = ray.intersectObjects(keys, true)[0]
      if (hit) return hit.object.parent
      // Between two keycaps: the gap belongs to the key whose place it is in
      const inside = ray.ray.clone().applyMatrix4(back.copy(keycaps.matrixWorld).invert())
      if (!inside.intersectPlane(HALF_WAY_UP, place)) return undefined
      return keys[KEYS.findIndex(({ x, z, width }) => Math.abs(place.x - x) <= width / 2 && Math.abs(place.z - z) <= 0.5)]
    },
  }
}
