import React, { useCallback } from 'react'
import PixelCanvas from './PixelCanvas'
import { CAMPUS, drawCampus } from '../pixel/campus'
import { profile } from '../data/apps'

export default function Landing({ night, onOpen }) {
  const draw = useCallback((ctx, tick) => drawCampus(ctx, tick, night), [night])
  return (
    <>
      <PixelCanvas
        className="campus"
        width={CAMPUS.width}
        height={CAMPUS.height}
        draw={draw}
        label="Pixel art of Geisel Library with a robot turret and an AI robot"
      />
      <div className="window-text landing">
        <h1>Hi, I'm {profile.name}.</h1>
        <p>{profile.intro}</p>
        <div className="buttons">
          <button type="button" className="button" onClick={() => onOpen('salimi')}>
            See my research
          </button>
          <button type="button" className="button pink" onClick={() => onOpen('contact')}>
            Contact me
          </button>
        </div>
      </div>
    </>
  )
}
