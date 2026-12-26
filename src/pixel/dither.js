const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
const STEPS = 5

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))

// Vertical gradient in five colors, blended with a 4 by 4 dither pattern.
export function dither(ctx, width, height, top, bottom) {
  const a = rgb(top)
  const b = rgb(bottom)
  const colors = Array.from({ length: STEPS }, (_, i) => {
    const t = i / (STEPS - 1)
    return `rgb(${a.map((v, k) => (v + (b[k] - v) * t) | 0)})`
  })
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const threshold = (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16
      ctx.fillStyle = colors[Math.min(STEPS - 1, Math.floor((y / height) * (STEPS - 1) + threshold))]
      ctx.fillRect(x, y, 1, 1)
    }
  }
}
