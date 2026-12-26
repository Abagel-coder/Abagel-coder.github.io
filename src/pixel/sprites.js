// Pixel art icons. Each one is drawn on a 32 by 32 grid. f is the animation frame, 0 or 1.
export const OUTLINE = '#151a45'

const SIZE = 32

export function makeCanvas(width, height) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  return canvas
}

// Returns R(x, y, width, height, color) for a canvas context.
export function painter(ctx) {
  return (x, y, width, height, color) => {
    ctx.fillStyle = color
    ctx.fillRect(x | 0, y | 0, width | 0, height | 0)
  }
}

// Draws rows of characters, one pixel per character. Characters missing from the palette are clear.
export function stamp(R, x, y, rows, palette) {
  rows.forEach((row, j) => [...row].forEach((ch, i) => palette[ch] && R(x + i, y + j, 1, 1, palette[ch])))
}

const drawings = {
  home(R, f) {
    R(3, 4, 26, 19, '#dfe8ff')
    R(3, 21, 26, 2, '#a9bdf0')
    R(5, 6, 22, 14, '#1c43d8')
    R(5, 6, 22, 1, '#4a7bff')
    R(10, 10, 3, 3, '#fff')
    R(19, 10, 3, 3, '#fff')
    if (f) (R(10, 10, 3, 2, '#1c43d8'), R(19, 10, 3, 2, '#1c43d8'))
    R(12, 16, 8, 1, '#fff')
    R(11, 15, 1, 1, '#fff')
    R(20, 15, 1, 1, '#fff')
    R(13, 23, 6, 3, '#a9bdf0')
    R(8, 26, 16, 3, '#dfe8ff')
    R(8, 28, 16, 1, '#a9bdf0')
  },
  geisel(R, f) {
    R(1, 27, 30, 4, '#4fc46a')
    R(1, 27, 30, 1, '#8be68c')
    const T = [
      [2, 10],
      [6, 16],
      [10, 22],
      [14, 28],
      [18, 22]
    ]
    for (const [y, w] of T) {
      const x = 16 - w / 2
      R(x, y, w, 1, '#f4f0ea')
      R(x, y + 1, w, 3, '#3aa0f0')
      for (let i = x + 1; i < x + w - 1; i += 3) R(i, y + 1, 1, 3, '#2a62cf')
      for (let i = x + 2 + (f ? 3 : 0); i < x + w - 1; i += 6) R(i, y + 1, 1, 1, '#c8f3ff')
      R(x, y + 3, 1, 1, '#c9c1cf')
    }
    R(4, 22, 24, 1, '#f4f0ea')
    R(14, 23, 4, 5, '#c9c1cf')
    for (let i = 0; i < 5; i++) {
      R(6 + i, 23 + i, 2, 1, '#f4f0ea')
      R(24 - i, 23 + i, 2, 1, '#f4f0ea')
      R(11 + (i >> 1), 23 + i, 1, 1, '#c9c1cf')
      R(20 - (i >> 1), 23 + i, 1, 1, '#c9c1cf')
    }
  },
  agent(R, f) {
    R(15, 1, 2, 2, f ? '#ff5470' : '#ffd93b')
    R(15, 3, 2, 3, '#8a93b8')
    R(6, 6, 20, 13, '#fff')
    R(6, 17, 20, 2, '#c3cdf0')
    R(8, 8, 16, 8, '#151a45')
    R(11, f ? 11 : 10, 3, f ? 1 : 4, '#5ef0ff')
    R(18, f ? 11 : 10, 3, f ? 1 : 4, '#5ef0ff')
    R(4, 10, 2, 5, '#ff8ab8')
    R(26, 10, 2, 5, '#ff8ab8')
    R(10, 20, 12, 8, '#b28cff')
    R(10, 26, 12, 2, '#8a5ff0')
    R(14, 22, 4, 3, '#ffd93b')
    R(11, 28, 3, 2, '#8a93b8')
    R(18, 28, 3, 2, '#8a93b8')
    R(6, 21, 3, 5, '#fff')
    R(22, 18, 8, 11, '#ffd93b')
    R(23, 20, 6, 8, '#fff')
    R(25, 17, 2, 2, '#8a93b8')
    R(24, 22, 1, 1, '#1fb36b')
    R(26, 22, 2, 1, OUTLINE)
    R(24, 24, 1, 1, '#1fb36b')
    R(26, 24, 2, 1, OUTLINE)
    R(24, 26, 1, 1, '#ff5470')
    R(26, 26, 2, 1, OUTLINE)
  },
  paper(R, f) {
    R(6, 2, 15, 28, '#fff')
    R(21, 7, 5, 23, '#fff')
    R(21, 2, 1, 5, '#c3cdf0')
    R(22, 3, 1, 4, '#c3cdf0')
    R(23, 4, 1, 3, '#c3cdf0')
    R(24, 5, 1, 2, '#c3cdf0')
    R(9, 6, 10, 2, OUTLINE)
    R(9, 10, 14, 1, '#8a93b8')
    R(9, 12, 12, 1, '#8a93b8')
    R(9, 26 - (f ? 6 : 4), 3, f ? 6 : 4, '#4a7bff')
    R(13, 26 - (f ? 9 : 10), 3, f ? 9 : 10, '#ff5470')
    R(17, 26 - (f ? 5 : 7), 3, f ? 5 : 7, '#1fb36b')
    R(8, 26, 16, 1, OUTLINE)
    stamp(R, 19, 14, ['.hh.hh', 'hhhhhh', 'hhhhhh', '.hhhh.', '..hh..'], { h: '#ff5470' })
  },
  turret(R, f) {
    const r = f ? -2 : 0
    for (const x of [2, 22]) {
      R(x, 22, 8, 8, '#3b4370')
      R(x + 2, 24, 4, 4, '#8a93b8')
      R(x + (f ? 1 : 0), 23, 1, 6, '#ffd93b')
      R(x + 7 - (f ? 1 : 0), 23, 1, 6, '#ffd93b')
    }
    R(5, 18, 22, 6, '#8a93b8')
    R(5, 18, 22, 1, '#c3cdf0')
    R(10, 17, 12, 11, '#fff')
    R(8, 18, 2, 9, '#ff3b5c')
    R(22, 18, 2, 9, '#ff3b5c')
    stamp(R, 13, 19, ['kkkk.', '....k', '.kkk.', '....k', '....k', 'kkkk.'], { k: OUTLINE })
    R(13, 14, 6, 4, '#5a6496')
    R(8, 6, 14, 9, '#c3cdf0')
    R(8, 6, 14, 2, '#fff')
    R(8, 13, 14, 2, '#8a93b8')
    R(10, 2, 8, 4, '#1fb36b')
    R(10, 2, 8, 1, '#8be68c')
    R(22 + r, 9, 8, 3, '#5a6496')
    R(22 + r, 9, 8, 1, '#8a93b8')
    R(16, 9, 4, 4, OUTLINE)
    R(17, 10, 2, 2, '#5ef0ff')
    if (f) R(30, 9, 2, 3, '#c6ff4a')
  },
  chip(R, f) {
    for (let i = 0; i < 5; i++) {
      const v = 6 + i * 4
      R(v, 1, 2, 30, '#ffd93b')
      R(1, v, 30, 2, '#ffd93b')
    }
    R(4, 4, 24, 24, '#2f9e6b')
    R(4, 4, 24, 2, '#6fe0a0')
    R(8, 8, 16, 16, '#232a5e')
    R(8, 8, 16, 1, '#5a6496')
    R(11, 13, 3, f ? 1 : 4, '#fff')
    R(18, 13, 3, f ? 1 : 4, '#fff')
    R(13, 19, 6, 1, '#fff')
    R(12, 18, 1, 1, '#fff')
    R(19, 18, 1, 1, '#fff')
    R(9, 17, 2, 1, '#ff8ab8')
    R(21, 17, 2, 1, '#ff8ab8')
  },
  notebook(R, f) {
    R(5, 3, 22, 26, '#ff9d2e')
    R(5, 3, 3, 26, '#e0701a')
    R(10, 5, 15, 22, '#fff')
    stamp(R, 12, 8, ['..rr...', '.r..r..', '.r..r.r', '.rrrrrr', '.r..r.r', '.r..r..'], { r: '#ff3b5c' })
    stamp(R, 19, 9, ['.r.', 'rrr', '.r.'], { r: '#ff3b5c' })
    R(12, 17, 11, 1, '#8a93b8')
    R(12, 20, f ? 11 : 8, 2, '#1fb36b')
    R(12, 23, f ? 7 : 10, 2, '#4a7bff')
    for (let i = 0; i < 4; i++) R(4, 6 + i * 6, 3, 2, '#c3cdf0')
  },
  mic(R, f) {
    R(11, 2, 10, 16, '#ff5f8a')
    R(12, 1, 8, 1, '#ff5f8a')
    R(12, 18, 8, 1, '#ff5f8a')
    R(12, 3, 2, 10, '#ffb3cb')
    for (let y = 5; y < 17; y += 3) R(11, y, 10, 1, '#c92f63')
    R(8, 12, 2, 6, '#c3cdf0')
    R(22, 12, 2, 6, '#c3cdf0')
    R(9, 18, 2, 3, '#c3cdf0')
    R(21, 18, 2, 3, '#c3cdf0')
    R(11, 21, 10, 2, '#c3cdf0')
    R(15, 23, 2, 4, '#8a93b8')
    R(10, 27, 12, 3, '#c3cdf0')
    if (f) {
      R(3, 7, 2, 8, '#ffd93b')
      R(27, 7, 2, 8, '#ffd93b')
    } else {
      R(5, 9, 1, 4, '#ffd93b')
      R(26, 9, 1, 4, '#ffd93b')
    }
  },
  laptop(R, f) {
    R(5, 5, 22, 16, '#5a6496')
    R(7, 7, 18, 12, '#10163c')
    R(9, 9, 5, 1, '#5ef0ff')
    R(11, 11, 8, 1, '#ffd93b')
    R(11, 13, 5, 1, '#ff8ab8')
    R(9, 15, 7, 1, '#5ef0ff')
    if (f) R(17, 15, 2, 1, '#fff')
    R(2, 21, 28, 4, '#c3cdf0')
    R(2, 24, 28, 2, '#8a93b8')
    R(13, 21, 6, 1, '#5a6496')
    stamp(R, 20, 13, ['h.h', 'hhh', '.h.'], { h: '#ff5470' })
  },
  flask(R, f) {
    R(12, 2, 8, 2, '#c3cdf0')
    R(13, 4, 6, 8, '#e4f4ff')
    for (let i = 0; i < 8; i++) R(12 - i, 12 + i * 2, 8 + i * 2, 2, i < 3 ? '#e4f4ff' : '#35d07f')
    R(5, 26, 22, 3, '#1fa862')
    R(9, 19, 3, 2, '#a5f5c0')
    R(f ? 17 : 15, f ? 16 : 21, 2, 2, '#a5f5c0')
    R(f ? 12 : 19, f ? 23 : 18, 2, 2, '#a5f5c0')
    if (f) R(15, 7, 2, 2, '#a5f5c0')
  },
  trophy(R, f) {
    R(9, 3, 14, 11, '#ffd93b')
    R(10, 14, 12, 2, '#ffd93b')
    R(12, 16, 8, 2, '#f0a81c')
    R(11, 4, 2, 9, '#fff3a8')
    R(20, 3, 3, 11, '#f0a81c')
    R(5, 5, 4, 2, '#f0a81c')
    R(5, 5, 2, 6, '#f0a81c')
    R(6, 10, 3, 2, '#f0a81c')
    R(23, 5, 4, 2, '#f0a81c')
    R(25, 5, 2, 6, '#f0a81c')
    R(23, 10, 3, 2, '#f0a81c')
    R(14, 18, 4, 5, '#f0a81c')
    R(9, 23, 14, 6, '#7a4a2a')
    R(13, 25, 6, 2, '#ffd93b')
    stamp(R, 14, 6, ['.w.', 'www', '.w.'], { w: '#fff' })
    if (f) {
      R(26, 1, 1, 3, '#fff')
      R(25, 2, 3, 1, '#fff')
    }
  },
  letter(R, f) {
    R(3, 8, 26, 18, '#fff')
    R(3, 24, 26, 2, '#c3cdf0')
    for (let i = 0; i < 11; i++) {
      R(4 + i, 9 + i, 2, 1, '#8a93b8')
      R(26 - i, 9 + i, 2, 1, '#8a93b8')
    }
    stamp(R, 13, 16 + (f ? -2 : 0), ['.hh.hh.', 'hhhhhhh', 'hhhhhhh', '.hhhhh.', '..hhh..', '...h...'], {
      h: '#ff5470'
    })
  },
  toolbox(R, f) {
    R(3, 14, 26, 14, '#ff5470')
    R(3, 14, 26, 2, '#ff9db0')
    R(3, 26, 26, 2, '#c42f50')
    R(11, 9, 10, 2, '#c3cdf0')
    R(11, 9, 2, 5, '#c3cdf0')
    R(19, 9, 2, 5, '#c3cdf0')
    R(3, 19, 26, 2, '#c42f50')
    R(13, 17, 6, 6, '#ffd93b')
    R(15, 19, 2, 2, OUTLINE)
    const y = f ? 0 : 2
    R(5, 3 + y, 3, 11 - y, '#8a93b8')
    R(4, 2 + y, 5, 3, '#c3cdf0')
    R(6, 2 + y, 1, 2, OUTLINE)
    R(24, 4 + y, 2, 10 - y, '#ffd93b')
    R(23, 8 + y, 4, 6 - y, '#4a7bff')
  }
}

// Adds a one pixel dark outline around whatever was drawn.
function outline(ctx) {
  const image = ctx.getImageData(0, 0, SIZE, SIZE)
  const alpha = image.data.slice()
  const filled = (x, y) => x >= 0 && y >= 0 && x < SIZE && y < SIZE && alpha[(y * SIZE + x) * 4 + 3] > 0
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (!filled(x, y) && (filled(x - 1, y) || filled(x + 1, y) || filled(x, y - 1) || filled(x, y + 1))) {
        image.data.set([21, 26, 69, 255], (y * SIZE + x) * 4)
      }
    }
  }
  ctx.putImageData(image, 0, 0)
}

const cache = {}

export function sprite(name, frame = 0) {
  const key = name + frame
  if (!cache[key]) {
    const canvas = makeCanvas(SIZE, SIZE)
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    drawings[name](painter(ctx), frame)
    outline(ctx)
    cache[key] = canvas
  }
  return cache[key]
}
