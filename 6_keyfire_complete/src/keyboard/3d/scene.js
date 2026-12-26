import * as THREE from 'three'
import { createKeycaps } from './keycaps.js'
import { createSwitches } from './switches.js'
import { createSteelPlate } from './steelPlate.js'
import { createLightBoard } from './lightBoard.js'
import { createMetalCase, TILT } from './metalCase.js'
import { createLights, createReflections } from './studio.js'
import { FOV, poseFor } from './poses.js'
import { journeyAt } from './journey.js'
import { createLayers } from './layers.js'
import { createKeyPress } from './keyPress.js'
import { Calm } from './motion.js'
import { light } from './light.js'
import { createFloor } from './floor.js'
import { createSparks } from './air.js'
import { createPicture } from './picture.js'

const SCROLL_CALM = 9 // the camera follows the scroll wheel softly; higher is faster
const TURN_CALM = 14
const TURN_BACK_CALM = 2.2
const STAY = 0.3 // after scrolling this part of a screen, a turned keyboard goes back to its place
const between = (value, least, most) => Math.min(most, Math.max(least, value))
const FADE_TIME = 0.16 // seconds; after 0.7 s a new colour is as good as finished
const START_TIME = 102 // a moment when the wave is bright in the middle

const mixPoses = (a, b, mix) => Object.fromEntries(Object.keys(a).map((key) => [key, a[key] + (b[key] - a[key]) * mix]))

/** Puts the keyboard into a canvas. The light in it always moves. */
export function createKeyboardScene(canvas, showNames) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }) // picture.js makes the edges smooth

  const scene = new THREE.Scene()
  scene.environment = createReflections(renderer)
  scene.environmentIntensity = 0.85
  scene.add(createLights())

  const metalCase = createMetalCase()
  const keyboard = new THREE.Group()
  keyboard.rotation.x = TILT
  const keycaps = createKeycaps()
  keyboard.add(keycaps, createSwitches(), createSteelPlate(), createLightBoard(), metalCase.group)
  scene.add(keyboard)
  const layers = createLayers(keyboard)
  const keyPress = createKeyPress(keycaps)

  const floor = createFloor()
  const pixels = { value: 1 }
  scene.add(floor.mesh, createSparks(pixels))

  // The camera belongs to the keyboard, because its places are measured from the keyboard
  const camera = new THREE.PerspectiveCamera(FOV, 1, 1, 400)
  keyboard.add(camera)
  const picture = createPicture(renderer, scene, camera)

  const size = { width: 1, height: 1 }
  const still = window.matchMedia('(prefers-reduced-motion: reduce)')
  let page = null // where the sections are
  const scroll = new Calm(window.scrollY, SCROLL_CALM)
  const turned = { side: new Calm(0, TURN_CALM), up: new Calm(0, TURN_CALM), toSide: 0, toUp: 0, fromSide: 0, fromUp: 0, at: 0, held: false }
  let frame = 0
  let last = 0
  let ratio = 1 // pixels of the picture per pixel of the page
  let finest = 2
  const slow = { frames: 0, time: 0 }
  const wanted = { from: light.uFrom.value.clone(), to: light.uTo.value.clone(), metal: metalCase.color.clone() }

  function placeCamera(p) {
    const forward = new THREE.Vector3(
      -Math.sin(p.around) * Math.cos(p.above),
      -Math.sin(p.above),
      -Math.cos(p.around) * Math.cos(p.above),
    )
    const right = forward.clone().cross(new THREE.Vector3(0, 1, 0)).normalize()
    right.applyAxisAngle(forward, -p.roll)
    const up = right.clone().cross(forward)
    camera.position.set(p.x, p.y, p.z).addScaledVector(forward, -p.distance)
    camera.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(right, up, forward.clone().negate()))

    // Turning by hand: walk around the middle of the keyboard
    const walk = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -turned.side.value)
    walk.multiply(new THREE.Quaternion().setFromAxisAngle(right, -turned.up.value))
    camera.position.applyQuaternion(walk)
    camera.quaternion.premultiply(walk)
    camera.aspect = size.width / size.height
    camera.setViewOffset(size.width, size.height, -p.side * size.width, -p.shift * size.height, size.width, size.height)
  }

  function resize() {
    const { width, height } = size
    pixels.value = ratio
    renderer.setPixelRatio(ratio)
    renderer.setSize(width, height, false)
    picture.setSize(width, height, ratio)
    floor.setSize(width * ratio, height * ratio)
  }

  /** A computer that is too slow gets a slightly less fine picture. */
  function checkSpeed(seconds) {
    if (seconds > 0.12) return // a pause, for example because another tab was open
    slow.frames += 1
    slow.time += seconds
    if (slow.frames < 60) return
    if (slow.time / slow.frames > 0.02 && ratio > 1.25) {
      ratio = finest = Math.max(1.25, ratio - 0.25)
      resize()
    }
    slow.frames = slow.time = 0
  }

  function fadeColors(seconds) {
    const step = still.matches || !seconds ? 1 : 1 - Math.exp(-seconds / FADE_TIME)
    light.uFrom.value.lerp(wanted.from, step)
    light.uTo.value.lerp(wanted.to, step)
    metalCase.color.lerp(wanted.metal, step)
  }

  /** The camera goes where the page and the hand want it. */
  function follow(seconds) {
    if (!turned.held && Math.abs(window.scrollY - turned.at) > size.height * STAY) turned.toSide = turned.toUp = 0
    const { side, up, toSide, toUp, held } = turned
    if (still.matches) {
      scroll.set(window.scrollY)
      side.set(toSide)
      up.set(toUp)
      return
    }
    scroll.step(window.scrollY, seconds)
    side.step(toSide, seconds, held ? TURN_CALM : TURN_BACK_CALM)
    up.step(toUp, seconds, held ? TURN_CALM : TURN_BACK_CALM)
  }

  function draw(now) {
    frame = 0
    if (!page || size.width === 1) return // the size of the window is not known yet
    const seconds = last ? (now - last) / 1000 : 0
    last = now
    if (!still.matches) {
      light.uTime.value += Math.min(seconds, 0.1)
      checkSpeed(seconds)
    }
    fadeColors(seconds)
    keyPress.step(Math.min(seconds, 0.05), still.matches) // after a pause the first step would be too long
    follow(Math.min(seconds, 0.1))
    const at = journeyAt(scroll.value, page)
    if (still.matches) for (const key of ['mix', 'open', 'names']) at[key] = Math.round(at[key])
    const pose = mixPoses(poseFor(at.from, size.width, size.height), poseFor(at.to, size.width, size.height), at.mix)
    placeCamera(pose)
    floor.setCameraDistance(pose.distance)
    layers.open(at.open)
    scene.updateMatrixWorld()
    showNames(at.names, at.names ? layers.places(camera, size) : [])
    picture.draw()
    if (!still.matches || keyPress.isMoving()) requestDraw()
  }

  function requestDraw() {
    if (!frame) frame = requestAnimationFrame(draw)
  }

  still.addEventListener('change', requestDraw)
  window.addEventListener('scroll', requestDraw, { passive: true })
  light.uTime.value = START_TIME

  return {
    setSize(width, height) {
      if (!width || !height) return
      requestDraw()
      if (size.width === width && size.height === height) return
      Object.assign(size, { width, height })
      ratio = Math.min(window.devicePixelRatio, finest)
      resize()
    },
    setPage(measured) {
      if (!page) scroll.set(window.scrollY)
      page = measured
      requestDraw()
    },
    findKey: keyPress.find,
    keyAt(x, y) {
      return keyPress.keyAt(new THREE.Vector2((x / size.width) * 2 - 1, 1 - (y / size.height) * 2), camera)
    },
    pressKey(key) {
      keyPress.press(key, still.matches)
      requestDraw()
    },
    releaseKey(key) {
      if (key) keyPress.release(key)
    },
    releaseKeys: keyPress.releaseAll,
    /** Turns the keyboard after the hand has moved this many pixels. */
    turn(x, y) {
      if (!turned.held) Object.assign(turned, { held: true, fromSide: turned.toSide, fromUp: turned.toUp })
      turned.toSide = between(turned.fromSide + x * 0.006, -1.2, 1.2)
      turned.toUp = between(turned.fromUp + y * 0.004, -0.3, 0.5) // never below the floor
      requestDraw()
    },
    /** The hand lets go: the keyboard stays as it is, until the visitor scrolls on. */
    keepTurn() {
      // A swipe that only scrolls wobbles sideways too: that does not start the way back again
      const { toSide, fromSide, toUp, fromUp } = turned
      if (turned.held && Math.max(Math.abs(toSide - fromSide), Math.abs(toUp - fromUp)) > 0.05) turned.at = window.scrollY
      turned.held = false
    },
    setLight({ from, to }) {
      wanted.from.set(from)
      wanted.to.set(to)
      requestDraw()
    },
    setCaseColor(color) {
      wanted.metal.set(color)
      requestDraw()
    },
    dispose() {
      cancelAnimationFrame(frame)
      still.removeEventListener('change', requestDraw)
      window.removeEventListener('scroll', requestDraw)
      scene.traverse((object) => {
        object.geometry?.dispose()
        object.material?.map?.dispose()
        object.material?.alphaMap?.dispose()
        object.material?.dispose()
      })
      scene.environment.dispose()
      floor.mesh.dispose()
      picture.dispose()
      renderer.dispose()
    },
  }
}
