import Keyboard from './Keyboard.jsx'

/** Fixed layer behind the page with the one keyboard. */
export default function Backdrop(props) {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden bg-ash">
      <div className="dust" />
      <Keyboard {...props} />
    </div>
  )
}
