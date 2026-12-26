import { afterAll, expect, test, vi } from 'vitest'
import { playClick, setSound, soundIsOn } from './sound.js'

// Tests have no loudspeaker: a stand-in that counts the clicks
let started = 0
const node = () => ({ connect: (next) => next, frequency: {}, gain: {}, start: () => started++ })
vi.stubGlobal(
  'AudioContext',
  class {
    sampleRate = 48000
    createBuffer = (channels, length) => ({ getChannelData: () => new Float32Array(length) })
    createBufferSource = node
    createBiquadFilter = node
    createGain = node
    resume() {}
  },
)
afterAll(() => vi.unstubAllGlobals())

test('a key is silent until the sound is switched on', () => {
  expect(soundIsOn()).toBe(false)
  playClick()
  expect(started).toBe(0)
})

test('one click for each key while the sound is on, none after it is switched off', () => {
  setSound(true)
  playClick()
  playClick()
  expect(started).toBe(2)
  setSound(false)
  playClick()
  expect(started).toBe(2)
})
