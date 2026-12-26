import { useEffect, useRef } from 'react'
import { MOST_LETTERS, titleOnScreen, titleStrength } from '../typing.js'
import SoundButton from './SoundButton.jsx'

const PLACEHOLDER = 'Type something'

export default function TypeOnIt({ text, onText, active, caretColor }) {
  const input = useRef(null)
  const shown = text || PLACEHOLDER

  // The words appear when they are above the keys, so they never lie over them
  useEffect(() => {
    const section = document.getElementById('type')
    const fade = () => {
      const strength = titleStrength()
      section.style.opacity = strength
      section.style.pointerEvents = strength > 0.3 ? '' : 'none'
    }
    fade()
    window.addEventListener('scroll', fade, { passive: true })
    window.addEventListener('resize', fade)
    return () => {
      window.removeEventListener('scroll', fade)
      window.removeEventListener('resize', fade)
    }
  }, [])

  // While this section is on screen, typing goes into the title without a click first.
  useEffect(() => {
    const onKeyDown = (event) => {
      const { key, target } = event
      // Autofill in some browsers sends a keydown without a key
      if (typeof key !== 'string') return
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if (key.length !== 1 && key !== 'Backspace') return
      if (target.matches('input[type=text], input[type=email]')) return
      if (key === ' ' && (input.current.value === '' || target.matches('button, a'))) return
      if (!titleOnScreen()) return
      input.current.focus({ preventScroll: true })
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  // Scrolled on: stop writing into a title nobody sees.
  useEffect(() => {
    if (!active && !titleOnScreen()) input.current.blur()
  }, [active])

  return (
    <section id="type" className="min-h-svh px-5 pt-[124px] text-center max-lg:[@media(max-height:639px)]:pt-[84px] lg:px-10 lg:pt-[78px]">
      <div className="relative">
        {/* --n: number of letters; long words get smaller so they stay on one line */}
        <h2 className="type-title font-title font-extrabold whitespace-pre" style={{ '--n': Math.max(shown.length, 14) }}>
          {shown}
          <span
            className="caret ml-[0.08em] inline-block h-[0.76em] w-[0.06em] translate-y-[0.05em]"
            style={{ background: caretColor }}
          />
        </h2>
        <input
          ref={input}
          type="text"
          aria-label="Type something"
          value={text}
          maxLength={MOST_LETTERS}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          onChange={(event) => onText(event.target.value)}
          onSelect={({ target }) => target.setSelectionRange(target.value.length, target.value.length)}
          className="absolute inset-0 w-full cursor-text text-base text-transparent caret-transparent outline-none selection:bg-transparent"
        />
      </div>
      <p className="mt-3 text-[18px] text-white/75">
        <span className="pointer-coarse:hidden">Use your own keyboard, or click the keys. Drag beside it to turn it.</span>
        <span className="hidden pointer-coarse:inline">Tap the keys, or the words to type. Swipe sideways to turn it.</span>
      </p>
      <SoundButton />
    </section>
  )
}
