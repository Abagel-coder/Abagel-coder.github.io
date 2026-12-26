import React, { useCallback, useEffect, useState } from 'react'
import apps from './data/apps'
import AppContent from './components/AppContent'
import Icon from './components/Icon'
import Landing from './components/Landing'
import Robot from './components/Robot'
import Taskbar from './components/Taskbar'
import Wallpaper from './components/Wallpaper'
import Window from './components/Window'

const find = (id) => apps.find((app) => app.id === id)
const focusSoon = (selector) =>
  requestAnimationFrame(() => document.querySelector(selector)?.focus({ preventScroll: true }))

export default function App() {
  // open keeps the order windows were opened. stack keeps which is in front, last on top.
  const [open, setOpen] = useState([])
  const [stack, setStack] = useState([])
  const [night, setNight] = useState(false)
  const [off, setOff] = useState(false)
  const active = stack[stack.length - 1]

  const raise = useCallback((id) => {
    setStack((ids) => (ids[ids.length - 1] === id ? ids : [...ids.filter((other) => other !== id), id]))
  }, [])

  const openApp = useCallback(
    (id) => {
      setOpen((ids) => (ids.includes(id) ? ids : [...ids, id]))
      raise(id)
      focusSoon(`.window[aria-label="${find(id).name}"]`)
    },
    [raise]
  )

  const closeApp = useCallback((id) => {
    setOpen((ids) => ids.filter((other) => other !== id))
    setStack((ids) => ids.filter((other) => other !== id))
    focusSoon(`.apps [data-app="${id}"]`)
  }, [])

  const turnOn = useCallback(() => {
    setOff(false)
    openApp('home')
  }, [openApp])

  // The landing window opens after the icons exist, because it is placed beside them.
  useEffect(() => openApp('home'), [openApp])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      if (off) turnOn()
      else if (active) closeApp(active)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [off, active, closeApp, turnOn])

  if (off) {
    return (
      <main className="off">
        <h2>It shut down when you asked.</h2>
        <p>Every AI system should do that. It is part of why I want to work in AI safety.</p>
        <button type="button" className="button" onClick={turnOn} autoFocus>
          Turn it back on
        </button>
      </main>
    )
  }

  return (
    <>
      <Wallpaper night={night} />
      <nav className="apps" aria-label="Apps">
        {apps.map((app) => (
          <button
            key={app.id}
            type="button"
            data-app={app.id}
            className={open.includes(app.id) ? 'on' : ''}
            onClick={() => openApp(app.id)}
          >
            <Icon name={app.icon} animate="hover" />
            <span>{app.name}</span>
          </button>
        ))}
      </nav>
      <main>
        {open.map((id, index) => (
          <Window
            key={id}
            app={find(id)}
            index={index}
            zIndex={100 + stack.indexOf(id)}
            onFocus={() => raise(id)}
            onClose={() => closeApp(id)}
          >
            {id === 'home' ? <Landing night={night} onOpen={openApp} /> : <AppContent app={find(id)} />}
          </Window>
        ))}
      </main>
      <Robot />
      <Taskbar
        open={open.map(find)}
        active={active}
        night={night}
        onOpen={openApp}
        onToggleNight={() => setNight(!night)}
        onShutDown={() => setOff(true)}
      />
    </>
  )
}
