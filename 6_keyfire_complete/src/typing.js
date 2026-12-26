export const MOST_LETTERS = 30

/** The title after a click on a keycap. Keys like F1 or CTRL write nothing. */
export function writeKeycap(text, label) {
  if (label === 'BACK') return text.slice(0, -1)
  if (text.length >= MOST_LETTERS) return text
  if (label === 'SPACE') return text && `${text} `
  if (label.length !== 1 || '←↑↓→'.includes(label)) return text
  return text + (text ? label.toLowerCase() : label)
}

/** 0 while "Type something" is still down at the keys, 1 when it is above them. */
export function titleStrength() {
  const { top } = document.getElementById('type').firstElementChild.getBoundingClientRect()
  return Math.min(1, Math.max(0, (0.46 - top / window.innerHeight) / 0.14))
}

/** True while "Type something" can be read below the menu. */
export function titleOnScreen() {
  const { top, bottom } = document.querySelector('.type-title').getBoundingClientRect()
  return titleStrength() > 0.3 && (top + bottom) / 2 > 60
}
