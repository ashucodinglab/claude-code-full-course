import * as THREE from 'three'
import { CASE } from './layout.js'
import { createCaseGeometry } from './caseBody.js'
import { createName } from './legends.js'
import { shine } from './light.js'
import { softBox } from './shapes.js'

export const TILT = 0.06 // the feet lift the back, so the keyboard leans towards you

const TUBE = { y: 0.23, z: -3.62, radius: 0.19 }
const CLAMPS = [-2, -1, 0, 1, 2].map((i) => i * 3.68)

function createNamePlate() {
  const { front, slopeTop, slopeDrop } = CASE
  const run = front - slopeTop
  const plate = new THREE.Mesh(
    new THREE.PlaneGeometry(2.42, 0.454),
    new THREE.MeshStandardMaterial({ alphaMap: createName(), transparent: true, depthWrite: false, color: '#0a0b0e', metalness: 0.4, roughness: 0.7 }),
  )
  const along = 0.76
  const lift = 0.004
  const length = Math.hypot(run, slopeDrop)
  plate.position.set(0, -slopeDrop * along + (lift * run) / length, slopeTop + run * along + (lift * slopeDrop) / length)
  plate.rotation.x = -Math.PI / 2 + Math.atan2(slopeDrop, run)
  return plate
}

// The metal stays dark; only what is close to the tube or inside the opening gets some light
const SPILL = `
  float toTube = length(at.yz - vec2(${(TUBE.y + 0.22).toFixed(2)}, ${TUBE.z.toFixed(2)}));
  float rim = 1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition)));
  outgoingLight += keyLight(at) * (0.02 + 0.5 * rim * rim * rim) * exp(-2.2 * toTube);
  // Walls of the slots
  float inside = max((1.0 - smoothstep(3.75, 3.97, own.z)) * step(3.6, own.z) * step(abs(own.x), 7.9), (1.0 - smoothstep(8.75, 8.98, abs(own.x))) * step(8.6, abs(own.x)) * step(abs(own.z), 3.1));
  outgoingLight += keyLight(at) * 0.16 * inside * step(own.y, -0.5);
`

/** The heavy block with its slots, name, light tube, clamps and feet. */
export function createMetalCase() {
  const group = new THREE.Group()
  group.name = 'metal case'

  const metal = shine(new THREE.MeshStandardMaterial({ metalness: 0.85, roughness: 0.42 }), SPILL)
  const dark = shine(new THREE.MeshStandardMaterial({ color: '#30333a', metalness: 0.75, roughness: 0.4 }), SPILL)
  const rubber = new THREE.MeshStandardMaterial({ color: '#0b0b0d', roughness: 0.9 })
  const glass = shine(new THREE.MeshStandardMaterial({ color: '#101114', roughness: 0.6 }), 'outgoingLight += keyLight(at) * 1.0;')

  const { body, panels } = createCaseGeometry()
  const slotPanels = new THREE.Mesh(panels, shine(new THREE.MeshStandardMaterial({ color: '#101114', roughness: 0.7 }), 'outgoingLight += keyLight(at) * 1.6;'))
  slotPanels.name = 'slot panels'
  group.add(new THREE.Mesh(body, metal), slotPanels, createNamePlate())

  const tube = new THREE.Mesh(new THREE.CapsuleGeometry(TUBE.radius, 15.1, 8, 24), glass)
  tube.name = 'light tube'
  tube.rotation.z = Math.PI / 2
  tube.position.set(0, TUBE.y, TUBE.z)
  group.add(tube)

  const clamp = softBox(0.62, 0.62, 0.56, 0.05)
  for (const x of CLAMPS) {
    const mesh = new THREE.Mesh(clamp, dark)
    mesh.position.set(x, 0.19, TUBE.z)
    group.add(mesh)
  }

  // Small screws at the inner end of each row of slots
  const screw = new THREE.CylinderGeometry(0.06, 0.075, 0.1, 16).rotateX(Math.PI / 2)
  for (const x of [-1.98, 1.98]) {
    const mesh = new THREE.Mesh(screw, dark)
    mesh.position.set(x, -1.18, CASE.front)
    group.add(mesh)
  }

  const footZ = -3.1
  const height = Math.tan(TILT) * (CASE.front - footZ)
  const foot = softBox(1.4, height + 0.04, 0.6, 0.04)
  for (const x of [-6.6, 6.6]) {
    const mesh = new THREE.Mesh(foot, rubber)
    mesh.position.set(x, CASE.bottom - height / 2, footZ)
    group.add(mesh)
  }

  return { group, color: metal.color }
}
