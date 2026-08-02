import * as THREE from 'three'

const LENGTH = 105
const WIDTH = 68
const PX_PER_M = 18

/**
 * Draws a mowed-stripe pitch (alternating green bands) with regulation
 * markings on a canvas, used as the color map for the ground plane.
 */
export function createPitchTexture() {
  const w = Math.round(LENGTH * PX_PER_M)
  const h = Math.round(WIDTH * PX_PER_M)
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!

  const stripes = 14
  const stripeW = w / stripes
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#1c8a49' : '#177a40'
    ctx.fillRect(i * stripeW, 0, stripeW, h)
  }

  // vignette of deeper green toward the touchlines for depth
  const grad = ctx.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, h * 0.75)
  grad.addColorStop(0, 'rgba(0,0,0,0)')
  grad.addColorStop(1, 'rgba(3,20,10,0.35)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, w, h)

  const m = (meters: number) => meters * PX_PER_M
  ctx.strokeStyle = 'rgba(240,251,243,0.92)'
  ctx.lineWidth = Math.max(2, PX_PER_M * 0.12)
  const pad = m(1)

  // outer boundary
  ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2)

  // halfway line
  ctx.beginPath()
  ctx.moveTo(w / 2, pad)
  ctx.lineTo(w / 2, h - pad)
  ctx.stroke()

  // center circle + spot
  ctx.beginPath()
  ctx.arc(w / 2, h / 2, m(9.15), 0, Math.PI * 2)
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(w / 2, h / 2, PX_PER_M * 0.18, 0, Math.PI * 2)
  ctx.fillStyle = 'rgba(240,251,243,0.92)'
  ctx.fill()

  const drawEnd = (x0: number, dir: 1 | -1) => {
    const boxW = m(16.5)
    const boxH = m(40.3)
    const boxX = dir === 1 ? x0 : x0 - boxW
    ctx.strokeRect(boxX, h / 2 - boxH / 2, boxW, boxH)

    const gaW = m(5.5)
    const gaH = m(18.32)
    const gaX = dir === 1 ? x0 : x0 - gaW
    ctx.strokeRect(gaX, h / 2 - gaH / 2, gaW, gaH)

    const spotX = x0 + dir * m(11)
    ctx.beginPath()
    ctx.arc(spotX, h / 2, PX_PER_M * 0.18, 0, Math.PI * 2)
    ctx.fill()

    ctx.beginPath()
    ctx.arc(spotX, h / 2, m(9.15), Math.PI * (dir === 1 ? -0.3 : 0.7), Math.PI * (dir === 1 ? 0.3 : 1.3))
    ctx.stroke()

    // corner arcs
    const corners: [number, number, number, number][] = [
      [pad, pad, 0, Math.PI / 2],
      [pad, h - pad, -Math.PI / 2, 0],
    ]
    corners.forEach(([cx, cy, a0, a1]) => {
      ctx.beginPath()
      ctx.arc(x0 === pad ? cx : w - pad, cy, m(1), a0, a1)
      ctx.stroke()
    })
  }

  drawEnd(pad, 1)
  drawEnd(w - pad, -1)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return { texture, length: LENGTH, width: WIDTH }
}
