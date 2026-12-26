// How far each layer rises (in key widths) and where its line starts. Measured from the picture "inside".
export const LAYERS = [
  { name: 'Keycaps', group: 'keycaps', lift: 5.73, line: [8.5, -0.6, 0.5] },
  { name: 'Switches', group: 'switches', lift: 3.86, line: [8.5, -0.36, 0.5] },
  { name: 'Steel plate', group: 'steel plate', lift: 2.68, line: [8.5, -0.44, 0.5] },
  { name: 'Light board', group: 'light board', lift: 1.43, line: [8.5, -0.4, 0.5] },
  { name: 'Metal case', group: 'metal case', lift: 0, line: [8, 0, 3.75] },
]
