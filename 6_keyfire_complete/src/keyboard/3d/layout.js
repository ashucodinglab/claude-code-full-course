// One normal key is 1 wide and 1 deep. x: left to right, y: up, z: towards the person.
// y = 0 is the top of the metal case; the middle of the keys is x = 0, z = 0.

const k = (labels, extra) => labels.split(' ').map((label) => ({ label, width: 1, ...extra }))
const wide = (label, width, extra) => ({ label, width, ...extra })
const grey = { grey: true }

const ROWS = [
  [...k('ESC', grey), ...k('F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 INS DEL')], // the knob fills the last place
  [...k('` 1 2 3 4 5 6 7 8 9 0 - ='), wide('BACK', 2, grey), ...k('HOME')],
  [wide('TAB', 1.5), ...k('Q W E R T Y U I O P [ ]'), wide('\\', 1.5), ...k('PGUP')],
  [wide('CAPS', 1.75), ...k("A S D F G H J K L ; '"), wide('ENTER', 2.25, grey), ...k('PGDN')],
  [wide('SHIFT', 2.25), ...k('Z X C V B N M , . /'), wide('SHIFT', 1.75), ...k('↑', grey), ...k('END')],
  [wide('CTRL', 1.25), wide('ALT', 1.25), wide('CMD', 1.25), wide('SPACE', 6.25), ...k('CMD FN CTRL'), ...k('← ↓ →', grey)],
]

export const KEYS = ROWS.flatMap((row, r) => {
  let left = -8
  return row.map((key) => {
    const x = left + key.width / 2
    left += key.width
    return { ...key, x, z: r - 2.5 }
  })
})

export const KNOB = { x: 7.5, z: -2.5 }

// Heights of the layers
export const KEY_BASE = -0.24
export const KEY_HEIGHT = 0.56
export const PLATE_Y = -0.32
export const BOARD_Y = -0.56

// The metal case
export const CASE = {
  halfWidth: 9,
  back: -4,
  front: 3.985,
  bottom: -1.4,
  corner: 0.8, // how much of each corner is cut off
  slopeTop: 3.5, // z where the slope begins
  slopeDrop: 0.427, // how far it goes down until the front
  well: { x: 8.14, back: -3.13, front: 3.12, floor: -0.7 },
}
