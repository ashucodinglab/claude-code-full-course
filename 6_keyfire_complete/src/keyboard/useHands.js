import { useEffect } from 'react'
import { keycapFor } from './keyNames.js'
import { playClick } from '../sound.js'

const CONTROLS = 'a, button, label, input, form, header'

// Below 1024 px these blocks have a solid background, so the keys behind them cannot be seen
const narrow = window.matchMedia('(width < 1024px)')
const covered = (target) => narrow.matches && Boolean(target.closest?.('[data-solid]'))

/** Everything the visitor does with the keyboard: pressing keys, clicking keycaps, turning it. */
export function useHands(scene, onKeycap) {
  useEffect(() => {
    if (!scene) return
    const down = new Map() // real key -> keycap
    let clicked = null
    let turning = null

    const press = (keycap) => {
      scene.pressKey(keycap)
      playClick()
    }
    const letGo = () => {
      down.clear()
      scene.releaseKeys()
    }

    const onKeyDown = (event) => {
      if (event.repeat || down.has(event.code) || event.target.closest?.('form')) return
      const keycap = scene.findKey(...keycapFor(event))
      if (!keycap) return
      press(keycap)
      if (event.key === 'CapsLock') scene.releaseKey(keycap) // a Mac reports its end only at the next press
      else down.set(event.code, keycap)
    }
    const onKeyUp = (event) => {
      if (event.key === 'Meta') return letGo() // a Mac does not report the end of keys held together with Cmd
      scene.releaseKey(down.get(event.code))
      down.delete(event.code)
    }

    const click = (event) => {
      const keycap = scene.keyAt(event.clientX, event.clientY)
      if (keycap) {
        press(keycap)
        onKeycap(keycap.name.slice(4))
      }
      return keycap
    }

    const onPointerDown = (event) => {
      if (event.button !== 0 || !event.isPrimary || event.target.closest(CONTROLS) || covered(event.target)) return
      const touch = event.pointerType !== 'mouse'
      if (!touch) clicked = click(event)
      // Texts can still be selected with the mouse
      if (clicked || (!touch && event.target.closest('h1, h2, p, li'))) return
      turning = { x: event.clientX, y: event.clientY, touch }
    }
    const onPointerMove = (event) => {
      if (!event.isPrimary) return
      if (turning) {
        const move = [event.clientX - turning.x, turning.touch ? 0 : event.clientY - turning.y]
        scene.turn(...move)
        document.documentElement.style.cursor = 'grabbing'
      } else if (event.pointerType === 'mouse') {
        const onKey =
          !event.target.closest?.(`${CONTROLS}, h1, h2, p`) && !covered(event.target) && scene.keyAt(event.clientX, event.clientY)
        document.documentElement.style.cursor = onKey ? 'pointer' : ''
      }
    }
    const onPointerUp = () => {
      scene.releaseKey(clicked)
      if (turning) {
        scene.keepTurn()
        document.documentElement.style.cursor = ''
      }
      clicked = turning = null
    }
    // On a touch screen a key is pressed by a tap, not at the beginning of scrolling
    const onClick = (event) => {
      if (event.pointerType === 'mouse' || !event.pointerType) return
      if (event.target.closest(CONTROLS) || covered(event.target)) return
      scene.releaseKey(click(event))
    }
    // Clicking keys and turning must not mark text or take the cursor out of the title
    const onMouseDown = (event) => (clicked || turning) && event.preventDefault()

    const listeners = [
      ['keydown', onKeyDown],
      ['keyup', onKeyUp],
      ['blur', letGo],
      ['pointerdown', onPointerDown],
      ['pointermove', onPointerMove],
      ['pointerup', onPointerUp],
      ['pointercancel', onPointerUp],
      ['mousedown', onMouseDown],
      ['click', onClick],
    ]
    for (const [name, listener] of listeners) window.addEventListener(name, listener)
    return () => {
      for (const [name, listener] of listeners) window.removeEventListener(name, listener)
      document.documentElement.style.cursor = ''
    }
  }, [scene, onKeycap])
}
