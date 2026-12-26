import React, { useCallback, useEffect, useMemo, useState } from 'react'
import PixelCanvas from './PixelCanvas'
import { PIXEL, drawWallpaper, makeBackdrop } from '../pixel/wallpaper'

const measure = () => ({
  width: Math.max(1, Math.ceil(window.innerWidth / PIXEL)),
  height: Math.max(1, Math.ceil(window.innerHeight / PIXEL))
})

export default function Wallpaper({ night }) {
  const [{ width, height }, setSize] = useState(measure)

  useEffect(() => {
    const resize = () => setSize(measure())
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  const backdrop = useMemo(() => makeBackdrop(width, height, night), [width, height, night])
  const draw = useCallback((ctx, tick) => drawWallpaper(ctx, backdrop, tick, night), [backdrop, night])
  return <PixelCanvas className="wallpaper" width={width} height={height} draw={draw} />
}
