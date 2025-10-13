'use client'

import { useState, useEffect } from 'react'

export default function Taskbar({ onAppClick }) {
  const [time, setTime] = useState('')

  useEffect(() => {
    const updateClock = () => {
      const now = new Date()
      const hours = now.getHours().toString().padStart(2, '0')
      const minutes = now.getMinutes().toString().padStart(2, '0')
      const seconds = now.getSeconds().toString().padStart(2, '0')
      setTime(`${hours}:${minutes}:${seconds}`)
    }

    updateClock()
    const interval = setInterval(updateClock, 1000)

    return () => clearInterval(interval)
  }, [])

  const apps = [
    { id: 'about', className: 'taskbar-about' },
    { id: 'projects', className: 'taskbar-projects' },
    { id: 'skills', className: 'taskbar-skills' },
    { id: 'contact', className: 'taskbar-contact' }
  ]

  return (
    <div className="taskbar">
      <div className="taskbar-left">
        {apps.map(app => (
          <div
            key={app.id}
            className={`taskbar-app ${app.className}`}
            onClick={() => onAppClick(app.id)}
          ></div>
        ))}
      </div>
      <div className="taskbar-clock">{time}</div>
    </div>
  )
}