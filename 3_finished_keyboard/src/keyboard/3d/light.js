import * as THREE from 'three'
import { LIGHTS } from '../../product.js'

/** So many rings of light can run at the same time. */
export const RINGS = 4

/** The one light of the keyboard. Everything that shines reads these values. */
export const light = {
  uTime: { value: 0 },
  uFrom: { value: new THREE.Color(LIGHTS[0].from) },
  uTo: { value: new THREE.Color(LIGHTS[0].to) },
  // Rings around pressed keys: x, z, age in seconds (below 0: does not run), strength
  uRings: { value: Array.from({ length: RINGS }, () => new THREE.Vector4(0, 0, 0, 0)) },
}

/** keyLight(place): colour and strength of the light at a place. About 0.5 when calm, up to 3 in the wave. */
export const KEY_LIGHT = /* glsl */ `
  uniform float uTime;
  uniform vec3 uFrom;
  uniform vec3 uTo;
  uniform vec4 uRings[${RINGS}];

  float wave(float x, float z) {
    // Two waves with different lengths: where they meet, it gets bright
    float a = 0.5 + 0.5 * sin(x * 0.56 - z * 0.09 - uTime * 0.85);
    float b = 0.5 + 0.5 * sin(x * 0.93 - z * 0.12 - uTime * 0.62 + 1.1);
    return pow(a, 3.0) * (0.25 + 1.3 * b * b);
  }

  float rings(vec2 at) {
    float sum = 0.0;
    for (int i = 0; i < ${RINGS}; i++) {
      vec4 ring = uRings[i];
      if (ring.w == 0.0) continue;
      float far = distance(at, ring.xy);
      if (ring.z < 0.0) {
        sum += 1.3 * exp(-far * far * 1.2);
      } else {
        float edge = (far - ring.z * 8.5) / (0.45 + ring.z * 0.5);
        sum += ring.w * (2.4 * exp(-edge * edge) * exp(-ring.z * 2.1) + 1.2 * exp(-far * far * 1.6 - ring.z * 5.0));
      }
    }
    return sum;
  }

  // A real lamp is never one pure colour: a touch paler, and red a touch warmer
  vec3 lamp(vec3 c) {
    c.g *= 1.0 + 0.5 * c.r * (1.0 - smoothstep(0.1, 0.35, c.g));
    return mix(c, vec3(dot(c, vec3(0.3, 0.5, 0.2))), 0.035);
  }

  vec3 lightColor(float x) {
    return mix(lamp(uFrom), lamp(uTo), smoothstep(-6.0, 4.3, x + 1.6 * sin(uTime * 0.31)));
  }

  vec3 keyLight(vec3 at) {
    float w = wave(at.x, at.z) + rings(at.xz);
    // The wave is brighter and a little paler
    return lightColor(at.x) * (0.5 + 1.5 * w) + w * vec3(0.08, 0.06, 0.06);
  }
`

/**
 * Lets a material shine with the key light. In the code, "at" is the place in the room,
 * "own" the place on the part itself, and "outgoingLight" the colour so far.
 */
export function shine(material, code) {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, light)
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 at;\nvarying vec3 own;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nown = position;\nat = (modelMatrix * vec4(position, 1.0)).xyz;')
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 at;\nvarying vec3 own;\n${KEY_LIGHT}`)
      .replace('#include <opaque_fragment>', `${code}\n#include <opaque_fragment>`)
  }
  material.customProgramCacheKey = () => code
  return material
}
