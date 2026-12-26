// From the scroll position to the state of the keyboard. No memory: the same position always gives the same picture.

/** 0 before a, 1 after b, and a soft way between them. */
export function soft(a, b, value) {
  const t = Math.min(1, Math.max(0, (value - a) / (b - a)))
  return t * t * t * (t * (6 * t - 15) + 10)
}

/** Where the sections are on the page, in pixels. */
export function measurePage() {
  const top = (id) => document.getElementById(id).getBoundingClientRect().top + window.scrollY
  const height = document.getElementById('inside').querySelector('[data-stage]').offsetHeight
  const end = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
  return {
    height,
    inside: top('inside'),
    stops: [
      ['start', 0],
      ['type', top('type')],
      ['inside', top('inside')],
      ['inside', top('lights') - height], // it stays here while the keyboard opens and closes
      ['lights', top('lights')],
      ['order', Math.min(end, top('order'))],
    ],
  }
}

/**
 * from, to, mix: the camera is between these two sections.
 * open: 0 closed, 1 fully open. names: 0 hidden, 1 visible.
 */
export function journeyAt(scroll, { stops, inside, height }) {
  const next = Math.max(1, stops.findIndex(([, y]) => y > scroll))
  const i = scroll >= stops.at(-1)[1] ? stops.length - 1 : next
  const [from, a] = stops[i - 1]
  const [to, b] = stops[i]
  const screens = (scroll - inside) / height
  return {
    from,
    to,
    mix: soft(a, b, scroll),
    open: soft(0, 0.75, screens) - soft(1.35, 2, screens),
    names: soft(0.72, 0.95, screens) - soft(1.2, 1.38, screens),
  }
}
