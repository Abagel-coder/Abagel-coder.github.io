// The desktop background: sky, sea, cliffs, palm trees, moving clouds and a sailboat.
import { OUTLINE, makeCanvas, painter } from './sprites'
import { dither } from './dither'

export const PIXEL = 4
const HORIZON = 0.76

function cliff(R, width, horizon, from, height, color, edge) {
  const start = Math.floor(width * from)
  for (let x = start; x < width; x++) {
    const t = (x - start) / (width - start)
    const h = Math.floor(Math.sqrt(t) * height + Math.sin(x * 0.21) * 1.6 + Math.sin(x * 0.07) * 2)
    if (h <= 0) continue
    R(x, horizon + 6 - h, 1, h, color)
    R(x, horizon + 6 - h, 1, 2, edge)
  }
}

function palm(R, x, y, height, color) {
  for (let i = 0; i < height; i++) R(x + Math.sin(i * 0.09) * 2, y - i, 2, 1, color)
  const topX = (x + Math.sin(height * 0.09) * 2) | 0
  const topY = y - height
  for (const [side, lift] of [
    [-1, 1],
    [1, 1],
    [-1, 0.5],
    [1, 0.5],
    [-1, 0],
    [1, 0]
  ]) {
    for (let i = 0; i < 11; i++) R(topX + side * i, topY - (1 - lift) * 4 + i * i * 0.07 * (lift + 0.25), 2, 2, color)
  }
}

// The parts that do not move.
export function makeBackdrop(width, height, night) {
  const canvas = makeCanvas(width, height)
  const ctx = canvas.getContext('2d')
  const R = painter(ctx)
  const horizon = (height * HORIZON) | 0
  if (night) dither(ctx, width, horizon, '#0d1450', '#2f4fc4')
  else dither(ctx, width, horizon, '#2a63f0', '#86c6ff')
  if (night) {
    let seed = 11
    for (let i = 0; i < (width * height) / 420; i++) {
      seed = (seed * 16807) % 2147483647
      R(seed % width, (seed >> 9) % Math.max(1, horizon - 20), 1, 1, i % 5 ? '#9db4ff' : '#fff')
    }
  }
  R(0, horizon, width, height - horizon, night ? '#16308f' : '#2f7de8')
  for (let y = horizon; y < height; y += 2) {
    for (let x = 0; x < width; x++) {
      if (Math.sin(x * 0.19 + y * 2.1) + Math.sin(x * 0.07 - y * 1.3) > 1.05)
        R(x, y, 1, 1, night ? '#3a5fd0' : '#7ec4ff')
    }
  }
  cliff(R, width, horizon, 0.56, 20, night ? '#1a2a78' : '#4b90f0', night ? '#2f469c' : '#7db4ff')
  cliff(R, width, horizon, 0.72, 30, night ? '#121f60' : '#2c62d2', night ? '#2a4a9a' : '#5c96f4')
  const palmColor = night ? '#0c1748' : '#1b48b8'
  palm(R, width * 0.9, horizon - 18, 26, palmColor)
  palm(R, width * 0.94, horizon - 20, 19, palmColor)
  palm(R, width * 0.83, horizon - 10, 17, palmColor)
  const x = (width * 0.8) | 0
  if (night) {
    R(x, 12, 14, 14, '#fff3c4')
    R(x + 4, 10, 13, 13, '#101a5c')
  } else {
    R(x + 3, 10, 12, 18, '#fff6b8')
    R(x, 13, 18, 12, '#fff6b8')
    R(x + 1, 11, 16, 16, '#fff6b8')
  }
  return canvas
}

// Start position, height, size and speed of each cloud.
const CLOUDS = [
  [0.12, 0.1, 1.1, 0.5],
  [0.42, 0.05, 0.8, 0.35],
  [0.62, 0.2, 1.4, 0.6],
  [0.9, 0.34, 1, 0.45],
  [0.28, 0.42, 1.2, 0.4],
  [0.75, 0.55, 0.9, 0.3]
]

export function drawWallpaper(ctx, backdrop, tick, night) {
  const { width, height } = backdrop
  const R = painter(ctx)
  ctx.drawImage(backdrop, 0, 0)
  const [cloud, shade] = night ? ['#4662c8', '#3450b0'] : ['#ffffff', '#c2e0ff']
  for (const [start, level, size, speed] of CLOUDS) {
    const span = width + 90
    const x = Math.floor((start * span + tick * speed * 0.25) % span) - 60
    const y = (level * height) | 0
    for (const [dx, dy, w, h] of [
      [0, 8, 46, 5],
      [6, 4, 30, 5],
      [14, 0, 14, 5],
      [28, 3, 12, 4]
    ]) {
      R(x + ((dx * size) | 0), y + ((dy * size) | 0), w * size, h * size, cloud)
    }
    R(x + 2, y + ((12 * size) | 0), 42 * size, 2, shade)
  }
  const boatX = Math.floor((width * 0.4 + tick * 0.2) % (width + 30)) - 10
  const boatY = ((height * HORIZON) | 0) + 5 + ((tick >> 2) & 1)
  for (let i = 0; i < 9; i++) {
    const left = (i * 0.6) | 0
    R(boatX + 6 - left, boatY - 10 + i, 1 + left, 1, night ? '#8fa6ff' : '#fff')
    R(boatX + 8, boatY - 10 + i, 1 + ((i * 0.45) | 0), 1, night ? '#8fa6ff' : '#fff')
  }
  R(boatX, boatY, 15, 2, '#ff5470')
  R(boatX + 1, boatY + 2, 13, 1, OUTLINE)
}
