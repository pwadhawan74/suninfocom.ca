'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

// ─────────────────────────────────────────────────────────────
// STEPS — edit here
// ─────────────────────────────────────────────────────────────
const STEPS = [
  {
    num:   '01',
    title: 'Discover',
    desc:  'Free strategy call. We learn your business, goals, and competition inside out.',
    color: '#CDB4DB',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
      </svg>
    ),
  },
  {
    num:   '02',
    title: 'Build',
    desc:  'We design, develop, and test your site. You approve every step — no surprises.',
    color: '#BDE0FE',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
  },
  {
    num:   '03',
    title: 'Grow',
    desc:  "90-day results guarantee kicks in. We don't stop working until you rank.",
    color: '#FFC8DD',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
      </svg>
    ),
  },
]

function StepCard({ step, index, inView }: { step: typeof STEPS[0]; index: number; inView: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null)

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el   = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x    = (e.clientX - rect.left) / rect.width  - 0.5
    const y    = (e.clientY - rect.top)  / rect.height - 0.5
    el.style.transform = `perspective(700px) rotateY(${x * 14}deg) rotateX(${-y * 10}deg) translateY(-6px)`
  }

  function handleMouseLeave() {
    if (cardRef.current)
      cardRef.current.style.transform = 'perspective(700px) rotateY(0deg) rotateX(0deg) translateY(0)'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 52 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay: index * 0.14, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative rounded-3xl p-8 cursor-default overflow-hidden h-full"
        style={{
          background:  step.color,
          transition: 'transform 0.18s ease',
          boxShadow:  `0 8px 40px ${step.color}66`,
        }}
      >
        {/* Big ghost number */}
        <span
          className="absolute top-4 right-6 text-8xl font-bold select-none"
          style={{
            fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif',
            color: 'rgba(80,20,100,0.06)',
          }}
        >
          {step.num}
        </span>

        {/* Icon badge */}
        <div
          className="mb-5 w-11 h-11 rounded-2xl flex items-center justify-center text-purple-900"
          style={{ background: 'rgba(255,255,255,0.38)', border: '1px solid rgba(255,255,255,0.5)' }}
        >
          {step.icon}
        </div>

        <h3
          className="text-2xl font-bold text-purple-950 mb-3"
          style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
        >
          {step.title}
        </h3>
        <p className="text-purple-900/70 text-sm leading-relaxed">{step.desc}</p>

        {/* Shine overlay on hover */}
        <div
          className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 hover:opacity-100 transition-opacity duration-300"
          style={{ background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.18) 0%, transparent 60%)' }}
        />
      </div>
    </motion.div>
  )
}

export function ThreeStepTeaser() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section ref={ref} className="py-28 px-6">
      <div className="mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center text-[11px] font-bold uppercase tracking-[0.22em] text-purple-700/60 mb-4"
        >
          How It Works
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.06 }}
          className="text-4xl md:text-5xl font-bold text-center text-purple-950 mb-16"
          style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
        >
          Three steps.<br />Real results.
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((step, i) => (
            <StepCard key={step.num} step={step} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
