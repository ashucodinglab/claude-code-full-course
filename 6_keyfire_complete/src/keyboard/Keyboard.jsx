import { useEffect, useRef, useState } from 'react'
import { load3d } from './load3d.js'
import { useHands } from './useHands.js'

/** Puts the five names next to their layers. amount: 0 hidden, 1 visible. */
function showNames(list, amount, places) {
  if (!list) return
  ;[...list.children].forEach((item, i) => {
    // One after the other, the top layer first
    const own = Math.min(1, Math.max(0, amount * 1.8 - i * 0.2))
    item.style.opacity = own
    if (!own) return
    const [x, y] = places[i]
    item.style.transform = `translate(${x}px, ${y}px) translateY(-50%)`
    item.firstChild.style.transform = `scaleX(${own})`
  })
}

/** The one 3D keyboard behind the page. The scroll position moves the camera. */
export default function Keyboard({ light, metal, names, onKeycap, onUnavailable }) {
  const holder = useRef(null)
  const [scene, setScene] = useState(null)

  useEffect(() => {
    const element = holder.current
    let made = null
    let observer = null
    let gone = false

    const start = async ({ createKeyboardScene, fontReady, measurePage }) => {
      await fontReady()
      if (gone) return
      // A new canvas each time: a used one cannot be started again
      const canvas = document.createElement('canvas')
      canvas.className = 'block size-full'
      element.append(canvas)
      try {
        made = createKeyboardScene(canvas, (amount, places) => showNames(names.current, amount, places))
      } catch (error) {
        console.warn('The 3D keyboard cannot be shown in this browser.', error)
        canvas.remove()
        onUnavailable(true)
        return
      }
      observer = new ResizeObserver(() => {
        made.setPage(measurePage())
        made.setSize(element.clientWidth, element.clientHeight)
      })
      observer.observe(element)
      observer.observe(document.body)
      setScene(made)
    }

    load3d()
      .then(start)
      .catch((error) => {
        console.warn('The 3D keyboard could not be loaded.', error)
        if (!gone) onUnavailable(true)
      })

    return () => {
      gone = true
      observer?.disconnect()
      made?.dispose()
      element.replaceChildren()
    }
  }, [names, onUnavailable])

  useEffect(() => scene?.setLight(light), [scene, light])
  useEffect(() => scene?.setCaseColor(metal.color), [scene, metal])
  useHands(scene, onKeycap)

  return <div ref={holder} className="absolute inset-0" />
}
