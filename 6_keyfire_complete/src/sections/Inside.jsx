import { LAYERS } from '../keyboard/layerList.js'
import LayerNames from './LayerNames.jsx'

/** Three screens long: the title stays in place while the keyboard opens, shows its layers and closes again. */
export default function Inside({ names, flat }) {
  // Without the 3D keyboard there is nothing to open: one screen with a plain list
  if (flat)
    return (
      <section id="inside" className="min-h-svh px-5 pt-[124px] lg:px-10 lg:pt-[96px]">
        <h2 className="title">Five layers deep</h2>
        <ul className="mt-6 w-64">
          {LAYERS.map(({ name }) => (
            <li key={name} className="border-t border-white/20 py-4 text-[18px] font-semibold">
              {name}
            </li>
          ))}
        </ul>
      </section>
    )

  return (
    // The negative margin makes the menu jump to the moment when everything is open
    <section id="inside" className="h-[300svh] scroll-mt-[-108svh]">
      <div data-stage className="sticky top-0 h-svh px-5 pt-[124px] lg:px-10 lg:pt-[96px]">
        <h2 className="title">Five layers deep</h2>
        <LayerNames ref={names} />
      </div>
    </section>
  )
}
