'use client'
import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'

// ─────────────────────────────────────────────────────────────
// SERVICES — edit here
// ─────────────────────────────────────────────────────────────
const SERVICES = [
  {
    title: 'Website Design',
    desc:  'High-converting sites built for SEO, speed, and trust. Every pixel purposeful.',
    color: '#CDB4DB',
    preview: 'Avg. 3× more leads in 30 days',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
  },
  {
    title: 'Mobile Apps',
    desc:  'iOS & Android apps that users actually love. From MVP to production in weeks.',
    color: '#BDE0FE',
    preview: '4.8★ avg store rating',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>
      </svg>
    ),
  },
  {
    title: 'Web Hosting',
    desc:  'Blazing-fast Canadian servers. 99.9% uptime guarantee. Fully managed.',
    color: '#A2D2FF',
    preview: '99.9% uptime SLA',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
      </svg>
    ),
  },
  {
    title: 'Google Cloud',
    desc:  'Enterprise cloud infrastructure. Migrated and managed so you never worry.',
    color: '#FFC8DD',
    preview: 'Google Partner certified',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>
      </svg>
    ),
  },
  {
    title: 'SEO & Rankings',
    desc:  'Page 1 Google in 90 days or we keep working for free. Guaranteed.',
    color: '#FFAFCC',
    preview: '50+ page-1 rankings delivered',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
      </svg>
    ),
  },
  {
    title: 'Email Solutions',
    desc:  'Professional email on your domain. Spam-free, reliable, fully set up for you.',
    color: '#CDB4DB',
    preview: '100% spam-free setup',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
  },
]

function ServiceCard({
  title, desc, color, preview, icon, index, inView,
}: typeof SERVICES[0] & { index: number; inView: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null)

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el   = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x    = (e.clientX - rect.left) / rect.width  - 0.5
    const y    = (e.clientY - rect.top)  / rect.height - 0.5
    el.style.transform = `perspective(800px) rotateY(${x * 12}deg) rotateX(${-y * 8}deg) translateY(-5px)`
  }

  function handleMouseLeave() {
    if (cardRef.current)
      cardRef.current.style.transform = 'perspective(800px) rotateY(0) rotateX(0) translateY(0)'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 44 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: (index % 3) * 0.1 + Math.floor(index / 3) * 0.15, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        className="group relative rounded-3xl p-7 overflow-hidden cursor-default h-full"
        style={{
          background:  `${color}28`,
          border:      `1px solid ${color}55`,
          transition: 'transform 0.16s ease, box-shadow 0.2s ease',
          boxShadow:  '0 2px 16px rgba(205,180,219,0.08)',
        }}
        onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 12px 48px ${color}44` }}
        onMouseLeave={e => {
          e.currentTarget.style.boxShadow = '0 2px 16px rgba(205,180,219,0.08)'
          handleMouseLeave()
        }}
      >
        {/* Corner glow */}
        <div
          className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{ background: `radial-gradient(circle, ${color}60 0%, transparent 70%)` }}
        />

        {/* Icon */}
        <div
          className="mb-5 w-12 h-12 rounded-2xl flex items-center justify-center text-purple-900"
          style={{ background: `${color}50`, border: `1px solid ${color}66` }}
        >
          {icon}
        </div>

        <h3
          className="text-xl font-bold text-purple-950 mb-2"
          style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
        >
          {title}
        </h3>
        <p className="text-purple-900/65 text-sm leading-relaxed mb-4">{desc}</p>

        {/* 3D Preview badge — visible on hover */}
        <div
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wide
                     opacity-0 group-hover:opacity-100 transition-all duration-200 -translate-y-1 group-hover:translate-y-0"
          style={{ background: `${color}40`, color: 'rgb(50,20,70)' }}
        >
          <span className="text-[8px]">▲</span>
          {preview}
        </div>
      </div>
    </motion.div>
  )
}

export function ServiceHighlights() {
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
          What We Build
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.06 }}
          className="text-4xl md:text-5xl font-bold text-center text-purple-950 mb-4"
          style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
        >
          Everything your business needs.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center text-purple-800/60 mb-16 max-w-xl mx-auto"
        >
          One partner. Complete digital stack. Hover to preview results.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((svc, i) => (
            <ServiceCard key={svc.title} {...svc} index={i} inView={inView} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-bold text-purple-900 underline underline-offset-4 hover:text-purple-950 transition-colors"
          >
            See all services + pricing →
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
