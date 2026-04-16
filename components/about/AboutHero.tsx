'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import dynamic from 'next/dynamic'

const MiniOrbCanvas = dynamic(() => import('@/components/ui/MiniOrbCanvas'), { ssr: false })

const VALUES = [
  { label: 'Transparency',   color: '#CDB4DB', desc: 'No hidden fees. No lock-in. You always know exactly what you\'re paying for.' },
  { label: 'Accountability', color: '#BDE0FE', desc: 'We guarantee results. Miss the mark, we keep working — free.' },
  { label: 'Craftsmanship',  color: '#A2D2FF', desc: 'Every pixel and line of code is treated like it matters. Because it does.' },
]

export function AboutHero() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section ref={ref} className="relative pt-32 pb-16 px-6 overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            background: 'radial-gradient(ellipse 100% 80% at 50% 0%, rgba(189,224,254,0.55) 0%, rgba(205,180,219,0.7) 55%, rgba(255,200,221,0.3) 100%)',
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, transparent, rgba(248,244,255,0.5))' }}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={inView ? { opacity: 0.7, scale: 1 } : {}}
          transition={{ duration: 1.2 }}
          className="absolute right-[4%] top-[6%] w-64 h-64 md:w-80 md:h-80 z-10 pointer-events-none"
        >
          <MiniOrbCanvas />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={inView ? { opacity: 0.4, scale: 1 } : {}}
          transition={{ duration: 1.5, delay: 0.12 }}
          className="absolute left-[2%] bottom-[10%] w-32 h-32 z-10 pointer-events-none"
        >
          <MiniOrbCanvas />
        </motion.div>

        <div className="relative z-20 mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-[11px] font-bold uppercase tracking-[0.28em] text-purple-700/60 mb-4"
          >
            Our Story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.07, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl font-bold text-purple-950 mb-5"
            style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
          >
            Built on trust since 2012
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="text-purple-800/62 text-lg max-w-xl mx-auto"
          >
            From a small desk in Jalandhar, Punjab, to clients across 4 continents.
            The same craftsmanship. The same values. Every project.
          </motion.p>

          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {VALUES.map(({ label, color }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                className="rounded-full px-4 py-2 text-xs font-bold"
                style={{ background: `${color}40`, border: `1px solid ${color}65`, color: 'rgb(50,15,70)' }}
              >
                {label}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Values bar ───────────────────────────────────── */}
      <section className="px-6 py-10">
        <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-5">
          {VALUES.map(({ label, desc, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="rounded-2xl p-5"
              style={{
                background:           'rgba(255,255,255,0.44)',
                backdropFilter:       'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border:               `1px solid ${color}50`,
              }}
            >
              <div
                className="w-2 h-2 rounded-full mb-3"
                style={{ background: color, boxShadow: `0 0 8px ${color}88` }}
              />
              <h3 className="font-bold text-purple-950 mb-1.5">{label}</h3>
              <p className="text-sm text-purple-800/62 leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  )
}
