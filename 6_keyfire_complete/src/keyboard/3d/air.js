import * as THREE from 'three'
import { light } from './light.js'
import { FLOOR_Y } from './floor.js'

const SPARKS = 60

/** Tiny sparks in both colours that float up slowly. */
export function createSparks(pixels) {
  const place = new Float32Array(SPARKS * 3)
  const nature = new Float32Array(SPARKS * 3) // speed, size, colour
  for (let i = 0; i < SPARKS; i++) {
    place.set([(Math.random() - 0.5) * 44, Math.random() * 16, (Math.random() - 0.6) * 34], i * 3)
    nature.set([0.12 + Math.random() * 0.3, 0.6 + Math.random() ** 3 * 1.4, Math.random()], i * 3)
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(place, 3))
  geometry.setAttribute('nature', new THREE.BufferAttribute(nature, 3))
  const material = new THREE.ShaderMaterial({
    uniforms: { ...light, uPixels: pixels },
    vertexShader: /* glsl */ `
      attribute vec3 nature;
      uniform float uTime;
      uniform float uPixels;
      uniform vec3 uFrom;
      uniform vec3 uTo;
      varying vec3 color;
      void main() {
        vec3 p = position;
        float height = mod(p.y + uTime * nature.x, 16.0);
        p.y = height + ${FLOOR_Y};
        p.x += sin(uTime * nature.x + position.z) * 0.6;
        color = mix(uFrom, uTo, step(0.5, nature.z)) + 0.25;
        // Quiet at the floor and at the top, and a slow twinkle
        color *= smoothstep(0.0, 2.0, height) * (1.0 - smoothstep(11.0, 16.0, height)) * (0.45 + 0.35 * sin(uTime * 0.9 + position.x * 7.0));
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = (nature.y + 0.8) * uPixels;
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 color;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        gl_FragColor = vec4(color * (1.0 - smoothstep(0.2, 1.0, d)), 0.0);
      }`,
    transparent: true,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneFactor,
    depthWrite: false,
  })
  const sparks = new THREE.Points(geometry, material)
  sparks.name = 'sparks'
  sparks.frustumCulled = false
  sparks.renderOrder = 2
  return sparks
}
