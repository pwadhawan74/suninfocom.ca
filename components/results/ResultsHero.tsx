'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

// ─────────────────────────────────────────────────────────────
// STATS — edit here
// ─────────────────────────────────────────────────────────────
const STATS = [
  { value: '200+',  label: 'Businesses helped',    color: '#CDB4DB' },
  { value: '73',    label: 'Avg days to results',  color: '#BDE0FE' },
  { value: '50+',   label: 'Page-1 rankings',       color: '#A2D2FF' },
  { value: '4.9★',  label: 'Average client rating', color: '#FFC8DD' },
]

export function ResultsHero() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <section ref={ref} className="pt-32 pb-6 px-6">
      <div className="mx-auto max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-[11px] font-bold uppercase tracking-[0.28em] text-purple-600/55 mb-4"
        >
          Proof It Works
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-5xl font-bold text-purple-950 mb-4"
          style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
        >
          Real results. Real growth.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.14 }}
          className="text-purple-800/62 max-w-lg mx-auto mb-12"
        >
          9 anonymous case studies from businesses we&apos;ve helped rank, launch, and scale.
          Client names kept confidential — results verified and on file.
        </motion.p>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          {STATS.map(({ value, label, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl py-5 px-4 text-center"
              style={{
                background:           `${color}22`,
                backdropFilter:       'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                border:               `1px solid ${color}50`,
              }}
            >
              <p
                className="text-2xl md:text-3xl font-bold text-purple-950 leading-none"
                style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
              >
                {value}
              </p>
              <p className="text-[11px] text-purple-700/55 font-semibold uppercase tracking-wide mt-1.5">
                {label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
