// Which keycap belongs to a pressed key? The letter decides. Only signs that have no keycap here,
// for example ü or !, use the keycap at the same place.

const NAMED = {
  ' ': 'SPACE', Backspace: 'BACK', Enter: 'ENTER', Tab: 'TAB', CapsLock: 'CAPS', Shift: 'SHIFT', Control: 'CTRL',
  Alt: 'ALT', AltGraph: 'FN', Fn: 'FN', Meta: 'CMD', Escape: 'ESC', Delete: 'DEL', Insert: 'INS', Home: 'HOME', End: 'END',
  PageUp: 'PGUP', PageDown: 'PGDN', ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→',
}

const PLACES = {
  Backquote: '`', Minus: '-', Equal: '=', BracketLeft: '[', BracketRight: ']', Backslash: '\\', Semicolon: ';', Quote: "'",
  Comma: ',', Period: '.', Slash: '/',
}

const SIGNS = "`-=[]\\;',./"

/** Returns [label, last]: last means the right one of two equal keys. */
export function keycapFor({ key, code, location }) {
  if (key in NAMED) return [NAMED[key], location === 2]
  if (/^F([1-9]|1[0-2])$/.test(key)) return [key, false]
  const letter = key.toUpperCase()
  if (/^[A-Z0-9]$/.test(letter) || (key.length === 1 && SIGNS.includes(key))) return [letter, false]
  const digit = /^Digit(\d)$/.exec(code)
  return [digit ? digit[1] : PLACES[code], false]
}
