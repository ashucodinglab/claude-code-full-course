// The quiet click of a key, made in code. It is off until the visitor switches it on.

const LENGTH = 0.03 // seconds
const LOUDNESS = 0.12 // 1 would be as loud as possible

let audio = null
let click = null
let on = false

/** A very short rustle that dies away quickly. */
function makeClick() {
  const buffer = audio.createBuffer(1, Math.ceil(audio.sampleRate * LENGTH), audio.sampleRate)
  const samples = buffer.getChannelData(0)
  for (let i = 0; i < samples.length; i++) {
    samples[i] = (Math.random() * 2 - 1) * Math.exp((-6 * i) / samples.length)
  }
  return buffer
}

export const soundIsOn = () => on

/** Call this from a click: a browser only allows sound after the visitor has done something. */
export function setSound(wanted) {
  on = wanted
  if (!on) return
  audio ??= new AudioContext()
  click ??= makeClick()
  audio.resume()
}

export function playClick() {
  if (!on) return
  audio.resume() // a phone may have paused it, for example after a call
  const source = audio.createBufferSource()
  const soft = audio.createBiquadFilter()
  const volume = audio.createGain()
  source.buffer = click
  soft.type = 'lowpass' // takes away the sharp high part
  soft.frequency.value = 2500
  volume.gain.value = LOUDNESS
  source.connect(soft).connect(volume).connect(audio.destination)
  source.start()
}
