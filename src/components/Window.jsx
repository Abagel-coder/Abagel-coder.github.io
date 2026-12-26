import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Icon from './Icon'
import { TASKBAR, homeWidth, isPhone, placeWindow } from './layout'

const snap = (value) => Math.round(value / 4) * 4

export default function Window({ app, index, zIndex, onFocus, onClose, children }) {
  const ref = useRef(null)
  const grab = useRef(null)
  const moved = useRef(false)
  const isHome = app.id === 'home'
  const [width, setWidth] = useState(() => (isHome ? homeWidth() : 470))
  const [pos, setPos] = useState({ x: 0, y: 0 })

  // Place the window once its size is known, and again when the pixel font has loaded.
  useLayoutEffect(() => {
    let active = true
    const place = () => active && !moved.current && ref.current && setPos(placeWindow(ref.current, isHome, index))
    place()
    document.fonts?.ready.then(place)
    return () => {
      active = false
    }
  }, [width])

  useEffect(() => {
    ref.current.focus({ preventScroll: true })
    const resize = () => {
      if (isHome) setWidth(homeWidth())
      if (!ref.current) return
      if (!moved.current) return setPos(placeWindow(ref.current, isHome, index))
      setPos((p) => ({
        x: Math.min(p.x, Math.max(12, window.innerWidth - ref.current.offsetWidth - 12)),
        y: Math.min(p.y, window.innerHeight - TASKBAR - 48)
      }))
    }
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  const startDrag = (event) => {
    if (event.target.closest('button') || isPhone()) return
    grab.current = { x: event.clientX - pos.x, y: event.clientY - pos.y }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  const drag = (event) => {
    if (!grab.current) return
    moved.current = true
    const x = event.clientX - grab.current.x
    const y = event.clientY - grab.current.y
    setPos({
      x: snap(Math.max(80 - ref.current.offsetWidth, Math.min(window.innerWidth - 80, x))),
      y: snap(Math.max(4, Math.min(window.innerHeight - TASKBAR - 48, y)))
    })
  }
  const endDrag = () => {
    grab.current = null
  }

  return (
    <section
      ref={ref}
      className="window"
      aria-label={app.name}
      tabIndex={-1}
      style={{ left: pos.x, top: pos.y, zIndex, '--width': `${width}px`, '--accent': app.color }}
      onPointerDown={onFocus}
      onFocus={onFocus}
    >
      <div
        className="titlebar"
        onPointerDown={startDrag}
        onPointerMove={drag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <Icon name={app.icon} />
        <span>{app.name}</span>
        <button type="button" aria-label={`Close ${app.name}`} onClick={onClose}>
          <svg viewBox="0 0 6 6" aria-hidden="true">
            <path d="M0 0h1v1H0zM1 1h1v1H1zM2 2h2v2H2zM4 1h1v1H4zM5 0h1v1H5zM1 4h1v1H1zM0 5h1v1H0zM4 4h1v1H4zM5 5h1v1H5z" />
          </svg>
        </button>
      </div>
      <div className="window-body">{children}</div>
    </section>
  )
}
