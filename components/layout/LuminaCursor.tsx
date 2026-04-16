'use client'
import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// ─────────────────────────────────────────────────────────────
// CONFIG — edit these to tune the cursor feel
// ─────────────────────────────────────────────────────────────
const SPRING    = { stiffness: 320, damping: 28, mass: 0.6 }
const COLORS    = ['#CDB4DB', '#A2D2FF', '#BDE0FE', '#FFC8DD', '#FFAFCC']
const MAX_PARTS = 18
const SPAWN_MS  = 32   // min ms between particles

interface Particle {
  id:    number
  x:     number
  y:     number
  color: string
  size:  number
  angle: number
}

// ─────────────────────────────────────────────────────────────
// LUMINA CURSOR
// Only activates on pointer:fine (desktop/trackpad)
// Hides on touch devices automatically
// ─────────────────────────────────────────────────────────────
export function LuminaCursor() {
  const [visible,   setVisible]   = useState(false)
  const [hover,     setHover]     = useState(false)
  const [clicking,  setClicking]  = useState(false)
  const [particles, setParticles] = useState<Particle[]>([])

  const mx = useMotionValue(-200)
  const my = useMotionValue(-200)
  const sx = useSpring(mx, SPRING)
  const sy = useSpring(my, SPRING)

  const lastSpawn = useRef(0)

  const spawnParticle = useCallback((x: number, y: number) => {
    const now = Date.now()
    if (now - lastSpawn.current < SPAWN_MS) return
    lastSpawn.current = now

    const id = now + Math.random()
    const p: Particle = {
      id,
      x: x + (Math.random() - 0.5) * 14,
      y: y + (Math.random() - 0.5) * 14,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size:  2.5 + Math.random() * 3.5,
      angle: Math.random() * 360,
    }

    setParticles(prev => [...prev.slice(-(MAX_PARTS - 1)), p])
    setTimeout(() => setParticles(prev => prev.filter(q => q.id !== id)), 520)
  }, [])

  useEffect(() => {
    // Only activate on real pointer devices
    if (!window.matchMedia('(pointer: fine)').matches) return

    document.documentElement.style.cursor = 'none'

    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX)
      my.set(e.clientY)
      spawnParticle(e.clientX, e.clientY)
      if (!visible) setVisible(true)
    }

    const onEnterInteractive = () => setHover(true)
    const onLeaveInteractive = () => setHover(false)
    const onDown  = () => setClicking(true)
    const onUp    = () => setClicking(false)
    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)

    window.addEventListener('mousemove',  onMove)
    window.addEventListener('mousedown',  onDown)
    window.addEventListener('mouseup',    onUp)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    // Detect hover on interactive elements
    const iElems = document.querySelectorAll('a, button, [role="button"], input, select, textarea, label')
    iElems.forEach(el => {
      el.addEventListener('mouseenter', onEnterInteractive)
      el.addEventListener('mouseleave', onLeaveInteractive)
    })

    return () => {
      document.documentElement.style.cursor = ''
      window.removeEventListener('mousemove',    onMove)
      window.removeEventListener('mousedown',    onDown)
      window.removeEventListener('mouseup',      onUp)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      iElems.forEach(el => {
        el.removeEventListener('mouseenter', onEnterInteractive)
        el.removeEventListener('mouseleave', onLeaveInteractive)
      })
    }
  }, [mx, my, spawnParticle, visible])

  if (!visible) return null

  return (
    <div
      className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* ── Sparkle trail particles ────────────────────── */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0.9, scale: 1,   x: p.x - p.size / 2, y: p.y - p.size / 2 }}
          animate={{ opacity: 0,   scale: 0.2, y: p.y - 18 }}
          transition={{ duration: 0.52, ease: 'easeOut' }}
          style={{
            position:     'absolute',
            width:        p.size,
            height:       p.size,
            borderRadius: '50%',
            background:   p.color,
            boxShadow:    `0 0 ${p.size * 2.5}px ${p.color}`,
            rotate:       p.angle,
          }}
        />
      ))}

      {/* ── Outer glow orb (spring lag) ────────────────── */}
      <motion.div
        style={{ x: sx, y: sy }}
        animate={{
          scale:  clicking ? 0.75 : hover ? 2.2 : 1,
          opacity: clicking ? 0.6 : 1,
        }}
        transition={{ scale: { duration: 0.22, ease: 'easeOut' } }}
        className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      >
        {/* Halo rings */}
        <div
          className="absolute -inset-4 rounded-full"
          style={{
            background: hover
              ? 'radial-gradient(circle, rgba(255,200,221,0.32) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(162,210,255,0.28) 0%, transparent 70%)',
          }}
        />
        {/* Main orb */}
        <div
          className="w-7 h-7 rounded-full transition-colors duration-200"
          style={{
            background: hover
              ? 'radial-gradient(circle, #FFC8DD 0%, rgba(255,175,204,0.4) 60%, transparent 100%)'
              : 'radial-gradient(circle, rgba(205,180,219,0.9) 0%, rgba(162,210,255,0.4) 60%, transparent 100%)',
            boxShadow: hover
              ? '0 0 20px rgba(255,175,204,0.7), 0 0 40px rgba(255,175,204,0.3)'
              : '0 0 18px rgba(162,210,255,0.6), 0 0 36px rgba(205,180,219,0.3)',
          }}
        />
      </motion.div>

      {/* ── Precise inner dot (instant) ────────────────── */}
      <motion.div
        style={{ x: mx, y: my }}
        animate={{ scale: clicking ? 0.5 : hover ? 0 : 1, opacity: hover ? 0 : 1 }}
        transition={{ duration: 0.12 }}
        className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      >
        <div
          className="w-2 h-2 rounded-full"
          style={{ background: '#fff', boxShadow: '0 0 6px rgba(162,210,255,0.9)' }}
        />
      </motion.div>
    </div>
  )
}
