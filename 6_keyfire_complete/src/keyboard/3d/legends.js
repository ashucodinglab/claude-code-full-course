import * as THREE from 'three'

const CELL = 128
const COLUMNS = 8
const FONT = "'Big Shoulders Variable'"

export const fontReady = () => document.fonts.load(`800 64px ${FONT}`, 'KEYFIRE').catch(() => {})

function drawArrow(ctx, turn) {
  ctx.rotate(turn)
  ctx.scale(1.35, 1.35)
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.moveTo(-34, 0)
  ctx.lineTo(24, 0)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(36, 0)
  ctx.lineTo(16, -11)
  ctx.lineTo(16, 11)
  ctx.fill()
}

const ARROWS = { '→': 0, '↓': Math.PI / 2, '←': Math.PI, '↑': -Math.PI / 2 }

/** One picture with all letters, and the place of each letter in it. */
export function createLegends(labels) {
  const names = [...new Set(labels)]
  const rows = Math.ceil(names.length / COLUMNS)
  const canvas = document.createElement('canvas')
  canvas.width = CELL * COLUMNS
  canvas.height = CELL * rows
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = ctx.strokeStyle = 'white'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'

  const cells = {}
  names.forEach((name, i) => {
    const column = i % COLUMNS
    const row = Math.floor(i / COLUMNS)
    ctx.save()
    ctx.translate((column + 0.5) * CELL, (row + 0.5) * CELL)
    if (name in ARROWS) drawArrow(ctx, ARROWS[name])
    else {
      const size = name.length === 1 ? 82 : 45
      ctx.font = `800 ${size}px ${FONT}`
      ctx.fillText(name, 0, size * 0.36)
    }
    ctx.restore()
    cells[name] = [column / COLUMNS, 1 - (row + 1) / rows, 1 / COLUMNS, 1 / rows]
  })

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return { texture, cells }
}

/** Dark KEYFIRE for the slope of the case. */
export function createName() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 192
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = 'white'
  ctx.textAlign = 'center'
  ctx.font = `800 168px ${FONT}`
  ctx.letterSpacing = '40px'
  ctx.fillText('KEYFIRE', 532, 160)
  const texture = new THREE.CanvasTexture(canvas)
  texture.anisotropy = 8
  return texture
}
