'use client'
import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'

const BADGES = [
  {
    label: 'Google Partner',
    desc:  'Certified Google Cloud & Ads partner.',
    color: '#BDE0FE',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
  },
  {
    label: 'Canadian Company',
    desc:  'Toronto office. Canadian servers. Maple leaf certified.',
    color: '#FFC8DD',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
  },
  {
    label: 'SSL & Security',
    desc:  'Every site ships with SSL, firewalls & daily backups.',
    color: '#A2D2FF',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
  },
  {
    label: '90-Day Guarantee',
    desc:  'Page 1 ranking or we keep working — zero extra charge.',
    color: '#FFAFCC',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
    ),
  },
]

export function TrustSignals() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section ref={ref} className="py-24 px-6" style={{ background: 'rgba(255,200,221,0.18)' }}>
      <div className="mx-auto max-w-6xl">

        {/* Guarantee callout */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl p-10 md:p-14 mb-16 text-center relative overflow-hidden"
          style={{ background: '#CDB4DB' }}
        >
          {/* Shine */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at 20% 20%, rgba(255,255,255,0.28) 0%, transparent 55%)',
            }}
          />

          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-purple-700/60 mb-4 relative">
            Our Promise
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold text-purple-950 mb-6 max-w-2xl mx-auto leading-tight relative"
            style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
          >
            &ldquo;Measurable results in 90 days — or we keep working for free.&rdquo;
          </h2>
          <p className="text-purple-800/65 text-sm max-w-lg mx-auto mb-8 relative">
            Google indexing takes up to 3 months. We won&apos;t take further payments until your website is on the first page of Google.
          </p>
          <Link
            href="/guarantee"
            className="relative inline-flex rounded-full px-8 py-4 text-sm font-bold text-purple-950 transition-all duration-200 hover:scale-105 hover:-translate-y-0.5"
            style={{ background: 'rgba(255,175,204,0.9)', boxShadow: '0 4px 24px rgba(255,175,204,0.5)' }}
          >
            Read the Full Guarantee →
          </Link>
        </motion.div>

        {/* Trust badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {BADGES.map(({ label, desc, color, icon }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3, transition: { duration: 0.18 } }}
              className="flex flex-col items-center gap-3 rounded-2xl p-6 text-center cursor-default"
              style={{
                background: 'rgba(255,255,255,0.5)',
                border:     `1px solid ${color}55`,
              }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center text-purple-800"
                style={{ background: `${color}40` }}
              >
                {icon}
              </div>
              <span className="text-xs font-bold text-purple-900 uppercase tracking-wide">{label}</span>
              <span className="text-[11px] text-purple-700/55 leading-snug">{desc}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
