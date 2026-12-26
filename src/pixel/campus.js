// The picture in the landing window: Geisel Library with the turret and the agent in front.
import { OUTLINE, makeCanvas, painter, sprite } from './sprites'
import { dither } from './dither'

export const CAMPUS = { width: 196, height: 78 }
const CENTER = 98

function tree(R, x, y, size, night) {
  R(x - 1, y - 14 * size, 2, 14 * size, '#8a5a3a')
  const [dark, light] = night ? ['#1d5a5a', '#2a7a68'] : ['#2f9e5b', '#5fd07a']
  for (const [dx, dy, w, h] of [
    [-7, -24, 14, 8],
    [-10, -19, 12, 7],
    [0, -20, 10, 7],
    [-4, -28, 9, 6]
  ]) {
    R(x + dx * size, y + dy * size, w * size, h * size, dark)
    R(x + dx * size + 1, y + dy * size, w * size - 3, 2, light)
  }
}

function sky(ctx, R, night) {
  const { width } = CAMPUS
  if (night) {
    dither(ctx, width, 60, '#1b1f5e', '#6a4bb8')
    let seed = 7
    for (let i = 0; i < 46; i++) {
      seed = (seed * 16807) % 2147483647
      R(seed % width, (seed >> 8) % 40, 1, 1, i % 4 ? '#c9c6ff' : '#fff')
    }
    R(160, 8, 9, 9, '#fff3c4')
    R(163, 7, 8, 8, '#2a2a72')
    return
  }
  dither(ctx, width, 60, '#8fd0ff', '#fff0b8')
  R(160, 8, 12, 12, '#fff')
  R(158, 10, 16, 8, '#fff')
  for (const [x, y] of [
    [18, 14],
    [62, 8],
    [128, 22]
  ]) {
    R(x, y, 20, 4, '#fff')
    R(x + 4, y - 3, 10, 3, '#fff')
    R(x + 2, y + 4, 14, 1, '#dff0ff')
  }
}

function ground(R, night) {
  const { width } = CAMPUS
  R(0, 52, width, 8, night ? '#2b3a86' : '#7fc0e8')
  for (let x = 0; x < width; x++) {
    const h = 4 + Math.round(3 * Math.sin(x * 0.05) + 2 * Math.sin(x * 0.13))
    R(x, 54 - h, 1, h + 4, night ? '#28407a' : '#8fd6a8')
  }
  R(0, 58, width, 20, night ? '#1f6a5a' : '#5fcf72')
  R(0, 58, width, 2, night ? '#35907a' : '#9bec8c')
  for (let i = 0; i < 60; i++) R((i * 37) % width, 62 + ((i * 7) % 15), 2, 1, night ? '#35907a' : '#48b862')
  for (let y = 60; y < 78; y++) {
    const half = (6 + (y - 60) * 1.5) | 0
    const color = y % 5 === 0 ? (night ? '#7a73a8' : '#f0c88c') : night ? '#8d86b8' : '#ffe3b0'
    R(CENTER - half, y, half * 2, 1, color)
  }
  for (const [x, size] of [
    [14, 1],
    [38, 0.8],
    [186, 1],
    [164, 0.8]
  ])
    tree(R, x, 60, size, night)
}

function geisel(R, night) {
  const concrete = night ? '#b9b2d6' : '#fbf6ee'
  const shade = night ? '#7f78ab' : '#d3c8cf'
  const glass = night ? '#ffd76a' : '#49aef5'
  const mullion = night ? '#e89a3a' : '#2a6bd6'
  const glint = night ? '#fff' : '#c8f3ff'
  const floors = [
    [6, 22],
    [13, 36],
    [20, 50],
    [27, 62],
    [34, 50]
  ]
  for (const [y, w] of floors) R(CENTER - w / 2 - 2, y - 1, w + 4, 9, OUTLINE)
  for (const [y, w] of floors) {
    const x = CENTER - w / 2
    R(x - 1, y, w + 2, 2, concrete)
    R(x, y + 2, w, 5, glass)
    for (let i = x + 2; i < x + w; i += 4) R(i, y + 2, 1, 5, mullion)
    for (let i = x + 3 + (y % 3) * 4; i < x + w - 2; i += 12) R(i, y + 3, 2, 1, glint)
    R(x - 1, y + 7, w + 2, 1, shade)
  }
  R(CENTER - 26, 42, 52, 3, concrete)
  R(CENTER - 26, 45, 52, 1, shade)
  for (let i = 0; i < 13; i++) {
    for (const side of [-1, 1]) {
      const front = (CENTER + side * (23 - i * 0.8) - (side > 0 ? 3 : 0)) | 0
      const back = (CENTER + side * (12 - i * 0.35) - (side > 0 ? 2 : 0)) | 0
      R(front - 1, 46 + i, 5, 1, OUTLINE)
      R(front, 46 + i, 3, 1, concrete)
      R(back, 46 + i, 2, 1, shade)
    }
  }
  R(CENTER - 5, 46, 10, 13, OUTLINE)
  R(CENTER - 4, 46, 8, 13, shade)
  R(CENTER - 2, 52, 4, 7, mullion)
}

const backdrops = {}

function backdrop(night) {
  if (!backdrops[night]) {
    const canvas = makeCanvas(CAMPUS.width, CAMPUS.height)
    const ctx = canvas.getContext('2d')
    const R = painter(ctx)
    sky(ctx, R, night)
    ground(R, night)
    geisel(R, night)
    backdrops[night] = canvas
  }
  return backdrops[night]
}

export function drawCampus(ctx, tick, night) {
  ctx.drawImage(backdrop(night), 0, 0)
  const shot = tick % 9
  ctx.drawImage(sprite('turret', shot === 0 && tick ? 1 : 0), 20, 42)
  ctx.drawImage(sprite('agent', tick && tick % 14 === 0 ? 1 : 0), 136, 43 + ((tick >> 1) & 1))
  if (shot > 0 && shot < 6) {
    const R = painter(ctx)
    R(52 + shot * 13, 52, 3, 2, '#c6ff4a')
    R(52 + shot * 13, 52, 1, 1, '#fff')
  }
}
