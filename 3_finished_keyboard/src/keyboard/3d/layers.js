import * as THREE from 'three'

// How far each layer rises (in key widths) and where its line starts. Measured from the picture "inside".
export const LAYERS = [
  { name: 'Keycaps', group: 'keycaps', lift: 5.73, line: [8.5, -0.6, 0.5] },
  { name: 'Switches', group: 'switches', lift: 3.86, line: [8.5, -0.36, 0.5] },
  { name: 'Steel plate', group: 'steel plate', lift: 2.68, line: [8.5, -0.44, 0.5] },
  { name: 'Light board', group: 'light board', lift: 1.43, line: [8.5, -0.4, 0.5] },
  { name: 'Metal case', group: 'metal case', lift: 0, line: [8, 0, 3.75] },
]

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
