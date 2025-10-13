'use client'

import { useState, useRef, useEffect } from 'react'

export default function Window({ id, title, isActive, isMinimized, onClose, onMinimize, children, left, top, width }) {
  const [position, setPosition] = useState({ x: left, y: top })
  const [isDragging, setIsDragging] = useState(false)
  const dragOffset = useRef({ x: 0, y: 0 })

  const handleMouseDown = (e) => {
    if (e.target.classList.contains('window-close') || e.target.classList.contains('window-minimize')) return
    
    setIsDragging(true)
    dragOffset.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y
    }
  }

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return
      
      setPosition({
        x: Math.max(0, e.clientX - dragOffset.current.x),
        y: Math.max(25, e.clientY - dragOffset.current.y)
      })
    }

    const handleMouseUp = () => {
      setIsDragging(false)
    }

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseup', handleMouseUp)
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging, position.x, position.y])

  if (!isActive) return null

  return (
    <div 
      className={`window active ${isMinimized ? 'minimizing' : ''}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: `${width}px`
      }}
    >
      <div 
        className="window-header"
        onMouseDown={handleMouseDown}
      >
        <div className="window-header-left">
          <div 
            className="window-close" 
            onClick={(e) => {
              e.stopPropagation()
              onClose()
            }}
          ></div>
          <div 
            className="window-minimize"
            onClick={(e) => {
              e.stopPropagation()
              onMinimize()
            }}
          ></div>
        </div>
        <div className="window-title">{title}</div>
        <div className="window-resize"></div>
      </div>
      <div className="window-content">
        {children}
      </div>
    </div>
  )
}