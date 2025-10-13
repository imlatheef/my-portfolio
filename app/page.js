'use client'

import { useState } from 'react'
import MenuBar from './components/MenuBar'
import Desktop from './components/Desktop'
import Window from './components/Window'
import Taskbar from './components/Taskbar'

export default function Home() {
  const [activeWindows, setActiveWindows] = useState([])
  const [minimizedWindows, setMinimizedWindows] = useState([])

  const openWindow = (windowId) => {
    // If minimized, restore it
    if (minimizedWindows.includes(windowId)) {
      setMinimizedWindows(minimizedWindows.filter(id => id !== windowId))
      if (!activeWindows.includes(windowId)) {
        setActiveWindows([...activeWindows, windowId])
      }
    } else if (!activeWindows.includes(windowId)) {
      // If not open, open it
      setActiveWindows([...activeWindows, windowId])
    }
  }

  const closeWindow = (windowId) => {
    setActiveWindows(activeWindows.filter(id => id !== windowId))
    setMinimizedWindows(minimizedWindows.filter(id => id !== windowId))
  }

  const minimizeWindow = (windowId) => {
    setMinimizedWindows([...minimizedWindows, windowId])
  }

  const windowsData = {
    about: {
      title: 'About Me',
      left: 100,
      top: 100,
      width: 450,
      content: (
        <>
          <h2>Welcome!</h2>
          <p>Hi, I&apos;m a passionate developer who loves creating beautiful and functional web experiences. This retro OS-style portfolio showcases my work with a classic Macintosh aesthetic.</p>
          <p>I specialize in front-end development with a focus on user experience and timeless design principles. When I&apos;m not coding, you can find me exploring new technologies and building cool projects.</p>
          <p>Feel free to explore my desktop and learn more about my work!</p>
        </>
      )
    },
    projects: {
      title: 'My Projects',
      left: 150,
      top: 140,
      width: 500,
      content: (
        <>
          <h2>Featured Work</h2>
          <div className="project-card">
            <h3>E-Commerce Platform</h3>
            <p>A full-featured online store with cart management, payment integration, and admin dashboard.</p>
          </div>
          <div className="project-card">
            <h3>Weather Dashboard</h3>
            <p>Real-time weather data visualization with interactive maps and 7-day forecasts.</p>
          </div>
          <div className="project-card">
            <h3>Task Manager App</h3>
            <p>Productivity tool with drag-and-drop interface, categories, and progress tracking.</p>
          </div>
        </>
      )
    },
    skills: {
      title: 'Technical Skills',
      left: 200,
      top: 180,
      width: 450,
      content: (
        <>
          <h2>What I Work With</h2>
          <div className="skills-grid">
            <div className="skill-tag">JavaScript</div>
            <div className="skill-tag">React</div>
            <div className="skill-tag">HTML/CSS</div>
            <div className="skill-tag">Node.js</div>
            <div className="skill-tag">Git</div>
            <div className="skill-tag">Tailwind</div>
            <div className="skill-tag">TypeScript</div>
            <div className="skill-tag">APIs</div>
          </div>
        </>
      )
    },
    contact: {
      title: 'Get In Touch',
      left: 250,
      top: 220,
      width: 420,
      content: (
        <>
          <h2>Let&apos;s Connect!</h2>
          <p>I&apos;m always interested in hearing about new projects and opportunities.</p>
          <p><strong>Email:</strong> your.email@example.com</p>
          <p><strong>GitHub:</strong> github.com/yourusername</p>
          <p><strong>LinkedIn:</strong> linkedin.com/in/yourprofile</p>
          <p><strong>Twitter:</strong> @yourhandle</p>
        </>
      )
    }
  }

  return (
    <>
      <MenuBar />
      <Desktop onIconClick={openWindow} />
      
      {Object.keys(windowsData).map((windowId) => (
        <Window
          key={windowId}
          id={windowId}
          title={windowsData[windowId].title}
          isActive={activeWindows.includes(windowId)}
          isMinimized={minimizedWindows.includes(windowId)}
          onClose={() => closeWindow(windowId)}
          onMinimize={() => minimizeWindow(windowId)}
          left={windowsData[windowId].left}
          top={windowsData[windowId].top}
          width={windowsData[windowId].width}
        >
          {windowsData[windowId].content}
        </Window>
      ))}

      <Taskbar 
        onAppClick={openWindow}
        activeWindows={activeWindows}
        minimizedWindows={minimizedWindows}
      />
    </>
  )
}