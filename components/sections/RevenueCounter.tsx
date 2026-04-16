'use client'
import { useRef, useEffect, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'

// ─────────────────────────────────────────────────────────────
// STATS — edit here
// ─────────────────────────────────────────────────────────────
const STATS = [
  { value: 12,  suffix: '+',  label: 'Years in business',       prefix: '',  color: '#CDB4DB' },
  { value: 200, suffix: '+',  label: 'Websites launched',       prefix: '',  color: '#BDE0FE' },
  { value: 90,  suffix: '%',  label: 'Client retention rate',   prefix: '',  color: '#A2D2FF' },
  { value: 3,   suffix: 'M+', label: 'Revenue generated (CAD)', prefix: '$', color: '#FFC8DD' },
]

function AnimatedNumber({
  value,
  suffix,
  prefix,
  inView,
  color,
}: {
  value: number
  suffix: string
  prefix: string
  inView: boolean
  color: string
}) {
  const [display, setDisplay] = useState(0)
  const hasRun = useRef(false)

  useEffect(() => {
    if (!inView || hasRun.current) return
    hasRun.current = true
    const ctrl = animate(0, value, {
      duration: 2.2,
      ease:     'easeOut',
      onUpdate: v => setDisplay(Math.round(v)),
    })
    return () => ctrl.stop()
  }, [inView, value])

  return (
    <span
      className="text-5xl md:text-6xl font-bold text-purple-950"
      style={{
        fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif',
        textShadow: `0 0 40px ${color}66`,
      }}
    >
      {prefix}{display}{suffix}
    </span>
  )
}

export function RevenueCounter() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      className="py-24 px-6"
      style={{ background: 'rgba(189,224,254,0.3)' }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {STATS.map(({ value, suffix, label, prefix, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 36 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-center"
            >
              {/* Glow disc */}
              <div
                className="relative inline-block"
              >
                <div
                  className="absolute inset-0 rounded-full blur-xl -z-10"
                  style={{ background: `${color}40`, transform: 'scale(1.5)' }}
                />
                <AnimatedNumber
                  value={value}
                  suffix={suffix}
                  prefix={prefix}
                  inView={inView}
                  color={color}
                />
              </div>
              <p className="text-sm text-purple-800/70 font-medium mt-2">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
