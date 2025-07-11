import './App.css'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import { useEffect, useState } from 'react'

function App() {
  const [mouseX, setMouseX] = useState(0)
  const [mouseY, setMouseY] = useState(0)

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMouseX(e.clientX)
      setMouseY(e.clientY)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="hero">
      <motion.div
        className="circle"
        animate={{
          x: mouseX / 15 - 50,
          y: mouseY / 15 - 50,
        }}
        transition={{ type: 'spring', stiffness: 100 }}
      />

      <header>
        <img src="/logo.png" alt="Logo ITHAR" className="logo" />
        <h1>Ithar Kazem</h1>
        <p>Graphiste & designer visuelle</p>
      </header>

      <section className="intro">
        <h2>Bienvenue sur mon portfolio</h2>
        <p>Je conçois des identités visuelles, logos, affiches et plus encore.</p>
      </section>
    </div>
  )
}

export default App
