import React, { useEffect, useRef, useState } from 'react'
import Icon from './Icon'
import { onTick } from '../pixel/ticker'

const LINES = [
  "I'm the agent. Anish tests me.",
  'Open the Robotics app. You can shoot things.',
  'I passed most of my tests.',
  'Press Night. The library lights up.',
  'You can turn me off with Shut down. I will not argue.'
]
const LEFT_EDGE = 240

// Walks along the taskbar and talks when pressed.
export default function Robot() {
  const ref = useRef(null)
  const walk = useRef({ x: window.innerWidth * 0.62, step: 4, talking: false })
  const [line, setLine] = useState(-1)
  const [bubble, setBubble] = useState(null)

  useEffect(() => {
    const place = (tick) => {
      const w = walk.current
      if (tick && !w.talking) {
        const right = Math.max(LEFT_EDGE + 40, window.innerWidth - 90)
        w.x += w.step
        if (w.x > right) w.step = -4
        if (w.x < LEFT_EDGE) w.step = 4
        w.x = Math.min(w.x, right)
      }
      const hop = tick && !w.talking && tick & 1 ? -4 : 0
      ref.current.style.transform = `translate(${Math.floor(w.x / 4) * 4}px, ${hop}px)`
    }
    place(0)
    return onTick(place)
  }, [])

  useEffect(() => {
    if (!bubble) return
    const timer = setTimeout(() => {
      walk.current.talking = false
      setBubble(null)
    }, 4500)
    return () => clearTimeout(timer)
  }, [bubble])

  const talk = () => {
    const next = (line + 1) % LINES.length
    walk.current.talking = true
    setLine(next)
    setBubble({ text: LINES[next], left: Math.max(10, Math.min(window.innerWidth - 270, walk.current.x - 60)) })
  }

  return (
    <>
      <button ref={ref} type="button" className="robot" aria-label="Talk to the robot" onClick={talk}>
        <Icon name="agent" animate="idle" />
      </button>
      <div aria-live="polite">
        {bubble && (
          <p className="bubble" style={{ left: bubble.left }}>
            {bubble.text}
          </p>
        )}
      </div>
    </>
  )
}
