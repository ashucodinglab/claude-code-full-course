import { LAYERS } from '../keyboard/layerList.js'

/** The five names. The 3D scene moves them next to their layers (see showNames in Keyboard.jsx). */
export default function LayerNames({ ref }) {
  return (
    <ul ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden">
      {LAYERS.map(({ name }) => (
        <li key={name} className="absolute top-0 left-0 flex items-center gap-1.5 whitespace-nowrap opacity-0 lg:gap-2.5">
          <span className="h-px w-4 origin-left bg-white/65 lg:w-[85px]" />
          <span className="text-[13px] leading-none font-semibold lg:text-[16px]">{name}</span>
        </li>
      ))}
    </ul>
  )
}
