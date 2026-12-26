import * as THREE from 'three'
import { LAYERS } from '../layerList.js'

/** Opens the keyboard and tells where on the screen the line of each layer starts. */
export function createLayers(keyboard) {
  const groups = LAYERS.map((layer) => keyboard.getObjectByName(layer.group))
  const point = new THREE.Vector3()
  return {
    open: (amount) => groups.forEach((group, i) => (group.position.y = LAYERS[i].lift * amount)),
    places: (camera, { width, height }) =>
      LAYERS.map(({ line }, i) => {
        groups[i].localToWorld(point.set(...line)).project(camera)
        return [((point.x + 1) / 2) * width, ((1 - point.y) / 2) * height]
      }),
  }
}
