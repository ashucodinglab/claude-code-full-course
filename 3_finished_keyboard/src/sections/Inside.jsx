import LayerNames from './LayerNames.jsx'

/** Three screens long: the title stays in place while the keyboard opens, shows its layers and closes again. */
export default function Inside({ names }) {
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
