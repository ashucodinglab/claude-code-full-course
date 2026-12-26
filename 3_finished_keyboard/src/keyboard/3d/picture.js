import * as THREE from 'three'
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'

/** Takes the bright parts of a picture and blurs them. The result is added in the last step, which saves a lot of time. */
class Glow extends UnrealBloomPass {
  get texture() {
    return this.renderTargetsHorizontal[0].texture
  }

  make(renderer, picture) {
    const step = (material, target) => {
      this._fsQuad.material = material
      renderer.setRenderTarget(target)
      this._fsQuad.render(renderer)
    }
    this.highPassUniforms.tDiffuse.value = picture
    this.highPassUniforms.luminosityThreshold.value = this.threshold
    step(this.materialHighPassFilter, this.renderTargetBright)

    let source = this.renderTargetBright
    for (let i = 0; i < this.nMips; i++) {
      const blur = this.separableBlurMaterials[i]
      blur.uniforms.colorTexture.value = source.texture
      blur.uniforms.direction.value = UnrealBloomPass.BlurDirectionX
      step(blur, this.renderTargetsHorizontal[i])
      blur.uniforms.colorTexture.value = this.renderTargetsHorizontal[i].texture
      blur.uniforms.direction.value = UnrealBloomPass.BlurDirectionY
      source = this.renderTargetsVertical[i]
      step(blur, source)
    }

    const all = this.compositeMaterial
    all.uniforms.bloomStrength.value = this.strength
    all.uniforms.bloomRadius.value = this.radius
    step(all, this.renderTargetsHorizontal[0])
  }
}

// Film-like colours, then a very fine grain, so that the dark parts show no stripes
const finish = {
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy, 0.0, 1.0);
    }`,
  fragmentShader: /* glsl */ `
    #include <tonemapping_pars_fragment>
    uniform sampler2D tPicture;
    uniform sampler2D tGlow;
    varying vec2 vUv;
    void main() {
      vec3 color = ACESFilmicToneMapping(texture2D(tPicture, vUv).rgb + texture2D(tGlow, vUv).rgb);
      gl_FragColor = sRGBTransferOETF(vec4(color, 1.0));
      float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
      gl_FragColor.rgb += (grain - 0.5) / 255.0;
    }`,
}

/** Draws the scene with smooth edges, lets bright parts shine into the air, and finishes the colours. */
export function createPicture(renderer, scene, camera) {
  // Smooth edges: on a sharp screen the pixels are so small that 2 samples look like 4, in half the time
  const samples = window.devicePixelRatio >= 1.5 ? 2 : 4
  const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples })
  const glow = new Glow(new THREE.Vector2(1, 1), 0.3, 0.8, 0.75)
  const material = new THREE.ShaderMaterial({
    ...finish,
    uniforms: { tPicture: { value: target.texture }, tGlow: { value: glow.texture }, toneMappingExposure: { value: 1 } },
    depthTest: false,
    depthWrite: false,
  })
  const quad = new FullScreenQuad(material)
  return {
    setSize(width, height, ratio) {
      target.setSize(Math.floor(width * ratio), Math.floor(height * ratio))
      glow.setSize(width, height) // the same glow on every screen, sharp or not
    },
    draw() {
      renderer.setRenderTarget(target)
      renderer.render(scene, camera)
      glow.make(renderer, target.texture)
      renderer.setRenderTarget(null)
      quad.render(renderer)
    },
    dispose() {
      target.dispose()
      glow.dispose()
      material.dispose()
      quad.dispose()
    },
  }
}
