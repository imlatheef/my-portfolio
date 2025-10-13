'use client'

import { useState, useRef } from 'react'

export default function Window({ id, title, isActive, onClose, children, left, top, width }) {
  const [position, setPosition] = useState({ x: left, y: top })
  const [isDragging, setIsDragging] = useState(false)
  const dragOffset = useRef({ x: 0, y: 0 })

  const handleMouseDown = (e) => {
    if (e.target.classList.contains('window-close')) return
    
    setIsDragging(true)
    dragOffset.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y
    }
  }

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

  // Add global event listeners for dragging
  if (typeof window !== 'undefined') {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseup', handleMouseUp)
    } else {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }

  if (!isActive) return null

  return (
    <div 
      className="window active"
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