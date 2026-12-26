import React, { useEffect, useRef } from 'react'
import { onTick } from '../pixel/ticker'

// A canvas that redraws on every animation tick. draw(ctx, tick, canvas) paints one frame.
export default function PixelCanvas({ width, height, draw, label, ...rest }) {
  const ref = useRef(null)
  const latest = useRef(draw)
  latest.current = draw

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const paint = (tick) => {
      ctx.clearRect(0, 0, width, height)
      latest.current(ctx, tick, canvas)
    }
    paint(0)
    return onTick(paint)
  }, [width, height, draw])

  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true }
  return <canvas ref={ref} width={width} height={height} {...a11y} {...rest} />
}
