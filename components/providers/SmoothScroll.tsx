'use client'
import { useEffect } from 'react'
import Lenis from 'lenis'

// ─────────────────────────────────────────────────────────────
// Smooth scroll provider — Lenis + requestAnimationFrame
// Compatible with Framer Motion useScroll (reads native scrollY)
// ─────────────────────────────────────────────────────────────
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      lerp:        0.09,   // lower = smoother but laggier; 0.09 is sweet spot
      smoothWheel: true,
      touchMultiplier: 1.5,
    })

    let raf: number
    function tick(time: number) {
      lenis.raf(time)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
    }
  }, [])

  return <>{children}</>
}
