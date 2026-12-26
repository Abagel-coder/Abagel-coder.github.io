import React, { useCallback } from 'react'
import PixelCanvas from './PixelCanvas'
import { sprite } from '../pixel/sprites'

// animate: 'hover' plays while the parent button is hovered or focused, 'idle' blinks now and then.
export default function Icon({ name, animate }) {
  const draw = useCallback(
    (ctx, tick, canvas) => {
      let frame = 0
      if (animate === 'idle') frame = tick && tick % 8 === 0 ? 1 : 0
      if (animate === 'hover' && canvas.closest('button')?.matches(':hover, :focus-visible')) frame = (tick >> 1) & 1
      ctx.drawImage(sprite(name, frame), 0, 0)
    },
    [name, animate]
  )
  return <PixelCanvas width={32} height={32} draw={draw} />
}
