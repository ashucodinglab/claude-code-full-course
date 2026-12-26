import { useState } from 'react'
import { setSound, soundIsOn } from '../sound.js'

/** Switches the key click on and off. The words say how it is now. */
export default function SoundButton() {
  const [on, setOn] = useState(soundIsOn)

  const toggle = () => {
    setSound(!on)
    setOn(!on)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="mt-2 h-10 cursor-pointer rounded-md border border-white/50 px-4 text-[15px] hover:bg-white/10"
    >
      {on ? 'Sound on' : 'Sound off'}
    </button>
  )
}
