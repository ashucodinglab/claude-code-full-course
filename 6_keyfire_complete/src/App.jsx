import { useCallback, useRef, useState } from 'react'
import Menu from './sections/Menu.jsx'
import Start from './sections/Start.jsx'
import TypeOnIt from './sections/TypeOnIt.jsx'
import Inside from './sections/Inside.jsx'
import Lights from './sections/Lights.jsx'
import Order from './sections/Order.jsx'
import Questions from './sections/Questions.jsx'
import { titleOnScreen, writeKeycap } from './typing.js'
import Backdrop from './keyboard/Backdrop.jsx'
import { CASES, LIGHTS } from './product.js'
import { useActiveSection } from './useActiveSection.js'

export default function App() {
  const [light, setLight] = useState(LIGHTS[0])
  const [metal, setMetal] = useState(CASES[0])
  const [text, setText] = useState('')
  const [flat, setFlat] = useState(false) // true: the 3D keyboard cannot be shown
  const names = useRef(null)
  const active = useActiveSection()

  // A click on a 3D key writes into the title, as long as the title can be seen
  const typeKeycap = useCallback((label) => {
    if (titleOnScreen()) setText((before) => writeKeycap(before, label))
  }, [])

  return (
    <>
      <Backdrop light={light} metal={metal} names={names} onKeycap={typeKeycap} onUnavailable={setFlat} />
      <Menu active={active} />
      <main className="relative">
        <Start />
        <TypeOnIt text={text} onText={setText} active={active === 'type'} caretColor={light.to} />
        <Inside names={names} flat={flat} />
        <Lights light={light} onLight={setLight} metal={metal} onMetal={setMetal} />
        <Order light={light} metal={metal} />
        <Questions />
      </main>
    </>
  )
}
