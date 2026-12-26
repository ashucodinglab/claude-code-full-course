// Where the camera stands for each section. The desktop numbers were measured from the five pictures (1440 x 860).
// target: the point in the middle of the picture; around / above / roll: angles; distance: in key widths.

export const FOV = 24.35
const PICTURE_SHAPE = 1440 / 860

const pose = (x, y, z, around, above, roll, distance) => ({ x, y, z, around, above, roll, distance })

const DESKTOP = {
  start: pose(-0.968, 0.192, -0.221, -0.442, 0.442, 0.022, 34.66),
  type: pose(0.002, 3.659, -0.033, 0.012, 0.821, -0.003, 37.45),
  inside: pose(4.191, 2.093, -0.183, -0.73, 0.494, 0.081, 52.44),
  lights: pose(-6.656, -1.771, 0.225, 0.638, 0.547, -0.115, 49.49),
  order: pose(11.834, -4.43, -0.083, -0.641, 0.677, 0.163, 65.9),
}

// On a phone: `span` is how many key widths fit across the window, `middle` how far down the keyboard is
// (0 to 1), and `side` moves it sideways: "inside" needs room for the names on the right.
const PHONE = {
  start: { around: -0.442, above: 0.5, roll: 0.02, span: 19.8, middle: 0.6 },
  type: { around: 0, above: 0.82, roll: 0, span: 19.4, middle: 0.6 },
  inside: { around: -0.6, above: 0.55, roll: 0.08, span: 25, middle: 0.56, side: -0.105 },
  lights: { around: 0.12, above: 0.72, roll: -0.01, span: 23, pixelsFromBottom: 72 },
  order: { around: -0.12, above: 0.72, roll: 0.01, span: 23, pixelsFromTop: 184 },
}

// "Type something", the line and the sound button below it end here; in a low window the keyboard gets smaller to fit below them
const wordsEnd = (height) => (height < 640 ? 84 : 124) + Math.min(116, height * 0.14) * 1.1 + 98
const LOOKS_HIGH = 0.44 // height of the keyboard per width, seen from the type section

const HALF = Math.tan((FOV * Math.PI) / 360)

export function poseFor(section, width, height) {
  const shape = width / height
  if (width >= 1024) {
    const p = DESKTOP[section]
    // A narrower window than the picture: step back, so nothing is cut off at the sides
    return { ...p, distance: p.distance * Math.max(1, PICTURE_SHAPE / shape), shift: 0, side: 0 }
  }
  const p = PHONE[section]
  const room = height - wordsEnd(height) - 12
  const low = section === 'type' && width * LOOKS_HIGH > room
  const span =
    section === 'lights'
      ? Math.max(p.span, (p.span * 720 * shape) / 375)
      : low
        ? (p.span * width * LOOKS_HIGH) / Math.max(room, 90)
        : p.span
  const distance = span / (2 * HALF * shape)
  const middle = p.pixelsFromTop ? p.pixelsFromTop / height : p.pixelsFromBottom ? 1 - p.pixelsFromBottom / height : low ? 1 - (room / 2 + 12) / height : p.middle
  return { ...pose(0, -0.4, 0, p.around, p.above, p.roll, distance), shift: middle - 0.5, side: p.side ?? 0 }
}
