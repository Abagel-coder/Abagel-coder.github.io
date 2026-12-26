import React, { useEffect, useState } from 'react'

const now = () => new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })

export default function Taskbar({ open, active, night, onOpen, onToggleNight, onShutDown }) {
  const [time, setTime] = useState(now)
  useEffect(() => {
    const timer = setInterval(() => setTime(now()), 5000)
    return () => clearInterval(timer)
  }, [])
  return (
    <div className="taskbar">
      <button type="button" onClick={onShutDown}>
        Shut down
      </button>
      <button type="button" className="phone-home" onClick={() => onOpen('home')}>
        Home
      </button>
      <div className="open-apps">
        {open.map((app) => (
          <button key={app.id} type="button" className={app.id === active ? 'on' : ''} onClick={() => onOpen(app.id)}>
            {app.name}
          </button>
        ))}
      </div>
      <button type="button" onClick={onToggleNight}>
        {night ? 'Day' : 'Night'}
      </button>
      <time>{time}</time>
    </div>
  )
}
