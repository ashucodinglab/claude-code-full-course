const LINKS = [
  ['#type', 'Type on it'],
  ['#inside', 'Inside'],
  ['#lights', 'Lights'],
]

/** Always visible. On a phone the links move to a second line. */
export default function Menu({ active }) {
  return (
    <header className="fixed inset-x-0 top-0 z-10 bg-linear-to-b from-ash from-75% to-transparent px-5 pt-4 pb-3 text-[15px] font-semibold lg:px-10">
      <nav aria-label="Main" className="flex flex-wrap items-center">
        <a href="#start" className="mr-auto flex min-h-11 items-center font-title text-[26px] leading-none font-extrabold tracking-[0.08em]">
          KEYFIRE
        </a>
        <div className="order-1 flex w-full justify-between sm:order-none sm:w-auto sm:gap-8 sm:pr-5">
          {LINKS.map(([href, label]) => (
            <a
              key={href}
              href={href}
              aria-current={href === `#${active}` ? 'true' : undefined}
              className="flex min-h-11 items-center decoration-2 underline-offset-[6px] hover:underline aria-[current]:underline"
            >
              {label}
            </a>
          ))}
        </div>
        <a href="#order" className="btn">
          Order
        </a>
      </nav>
    </header>
  )
}
