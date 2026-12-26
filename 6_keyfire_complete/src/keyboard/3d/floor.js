import * as THREE from 'three'
import { Reflector } from 'three/examples/jsm/objects/Reflector.js'
import { KEY_LIGHT, light } from './light.js'

export const FLOOR_Y = -2.08

/** Two lamps behind the keyboard, one per colour. You see their shine on the wet floor. */
export const LAMP = { x: 6, y: 3.75, z: -5.5 }

const shader = {
  name: 'WetFloor',
  uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null } },
  vertexShader: /* glsl */ `
    uniform mat4 textureMatrix;
    varying vec4 mirrorAt;
    varying vec3 at;
    void main() {
      mirrorAt = textureMatrix * vec4(position, 1.0);
      at = (modelMatrix * vec4(position, 1.0)).xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uFar;
    varying vec4 mirrorAt;
    varying vec3 at;
    ${KEY_LIGHT}

    // Light that falls on the floor around a point
    float pool(vec2 middle, float size) {
      vec2 d = (at.xz - middle) / size;
      return 1.0 / pow(1.0 + dot(d, d), 1.1);
    }

    // Shine of a lamp in the wet floor: how close does the mirrored view pass the lamp?
    float shineOf(vec3 source, vec3 view) {
      vec3 toLamp = source - at;
      vec3 miss = toLamp - view * max(0.0, dot(toLamp, view));
      return 1.0 / pow(1.0 + dot(miss, miss) / 2.4, 1.3);
    }

    vec4 mirrorColor() {
      vec2 p = mirrorAt.xy / mirrorAt.w;
      // A little soft, because the floor is not perfectly flat
      vec2 s = vec2(0.0009, 0.0014);
      return texture2D(tDiffuse, p) * 0.28
        + (texture2D(tDiffuse, p + vec2(s.x, s.y)) + texture2D(tDiffuse, p + vec2(-s.x, s.y))
        + texture2D(tDiffuse, p + vec2(s.x, -s.y)) + texture2D(tDiffuse, p - s)) * 0.18;
    }

    void main() {
      vec3 toEye = cameraPosition - at;
      float distance = length(toEye);
      vec3 view = reflect(-toEye / distance, vec3(0.0, 1.0, 0.0));

      // The dark room: blue-black near, a little lighter behind, then black
      float ratio = distance / uFar;
      vec3 color = mix(vec3(0.0072, 0.0105, 0.0185), vec3(0.0098, 0.0114, 0.0172), smoothstep(0.95, 1.45, ratio));
      color = mix(vec3(0.0005, 0.0012, 0.0045), color, 1.0 - smoothstep(1.35, 2.0, ratio));

      vec3 from = lamp(uFrom);
      vec3 to = lamp(uTo);
      float left = pool(vec2(-6.6, 6.3), 1.0);
      float right = pool(vec2(6.6, 6.3), 1.0);
      color = color * (1.0 - 0.6 * max(left, right)) + from * 0.1 * left + to * 0.095 * right;
      color += from * 0.05 * pool(vec2(-6.9, -8.0), 2.4) + to * 0.05 * pool(vec2(6.9, -8.0), 2.4);

      vec4 mirror = mirrorColor();
      vec3 lamps = from * shineOf(vec3(${-LAMP.x}.0, ${LAMP.y}, ${LAMP.z}), view)
                 + to * shineOf(vec3(${LAMP.x}.0, ${LAMP.y}, ${LAMP.z}), view);
      color += lamps * 0.15;
      // Mostly the bright parts show up in the mirror
      float bright = max(mirror.r, max(mirror.g, mirror.b));
      color += min(mirror.rgb, 1.6) * mix(0.12, 0.26, smoothstep(0.03, 0.3, bright));
      gl_FragColor = vec4(color, 1.0);
    }`,
}

export function createFloor() {
  const floor = new Reflector(new THREE.PlaneGeometry(600, 600), { shader, clipBias: 0.001, multisample: 2 })
  floor.name = 'floor'
  floor.rotation.x = -Math.PI / 2
  floor.position.y = FLOOR_Y
  floor.renderOrder = 0.5 // after the keyboard, so that hidden floor costs nothing
  const { uniforms } = floor.material
  Object.assign(uniforms, light, { uFar: { value: 50 } })
  return {
    mesh: floor,
    setSize: (width, height) => floor.getRenderTarget().setSize(Math.ceil(width / 2.5), Math.ceil(height / 2.5)),
    /** The darkness in the distance depends on how far away the camera is. */
    setCameraDistance: (distance) => (uniforms.uFar.value = 15 + 0.7 * distance),
  }
}
