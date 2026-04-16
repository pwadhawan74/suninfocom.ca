'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'

// ─────────────────────────────────────────────────────────────
// SERVICES — edit here
// ─────────────────────────────────────────────────────────────
const SERVICES = [
  {
    title:      'Website Design',
    tagline:    'High-converting sites built for SEO, speed, and trust.',
    color:      '#CDB4DB',
    metric:     '3×',
    metricLabel:'More leads (avg 30 days)',
    price:      'From CA$1,800',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <line x1="8" y1="21" x2="16" y2="21"/>
        <line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
    features: [
      'Fully custom — no templates',
      'SEO-optimised structure & meta',
      'Google PageSpeed 90+ guarantee',
      'Mobile-first responsive layout',
      'Launched in 2–4 weeks',
    ],
  },
  {
    title:      'Mobile Apps',
    tagline:    'iOS & Android apps users actually love.',
    color:      '#BDE0FE',
    metric:     '4.8★',
    metricLabel:'Avg App Store rating',
    price:      'From CA$4,800',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
        <line x1="12" y1="18" x2="12.01" y2="18"/>
      </svg>
    ),
    features: [
      'Native iOS + Android or React Native',
      'MVP to production in 6–8 weeks',
      'App Store submission handled',
      'Push notifications + analytics',
      'Post-launch support included',
    ],
  },
  {
    title:      'Web Hosting',
    tagline:    'Blazing-fast Canadian servers. Fully managed.',
    color:      '#A2D2FF',
    metric:     '99.9%',
    metricLabel:'Uptime SLA guarantee',
    price:      'From CA$29/mo',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
      </svg>
    ),
    features: [
      'Canadian data centres (Toronto)',
      'Free SSL + daily backups',
      'One-click WordPress install',
      'Managed security + updates',
      '24/7 monitoring & alerts',
    ],
  },
  {
    title:      'Google Cloud',
    tagline:    'Enterprise infrastructure. Migrated and managed.',
    color:      '#FFC8DD',
    metric:     '40%',
    metricLabel:'Avg infra cost reduction',
    price:      'From CA$500/mo',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>
      </svg>
    ),
    features: [
      'GCP setup, migration & management',
      'Auto-scaling & load balancing',
      'Cloud SQL, Storage, Compute',
      'Security hardening & IAM',
      'Google Partner certified',
    ],
  },
  {
    title:      'SEO & Rankings',
    tagline:    'Page 1 Google in 90 days — or we keep working free.',
    color:      '#FFAFCC',
    metric:     '90',
    metricLabel:'Days to page 1 (guaranteed)',
    price:      'From CA$699/mo',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/>
        <path d="m21 21-4.35-4.35"/>
      </svg>
    ),
    features: [
      'Keyword research + strategy',
      'On-page & technical SEO',
      'Link building (white-hat)',
      'Monthly ranking reports',
      '90-day results guarantee',
    ],
  },
  {
    title:      'Email Solutions',
    tagline:    'Professional email on your domain. Spam-free.',
    color:      '#CDB4DB',
    metric:     '100%',
    metricLabel:'Spam-free inbox setup',
    price:      'From CA$8/mo',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    features: [
      'Google Workspace or Microsoft 365',
      'Custom domain email (you@yourbiz.ca)',
      'SPF, DKIM, DMARC configured',
      'Migration from old provider',
      'Full team setup & training',
    ],
  },
]

// ─────────────────────────────────────────────────────────────
// SERVICE CARD
// ─────────────────────────────────────────────────────────────
function ServiceCard({
  service, index, inView,
}: { service: typeof SERVICES[0]; index: number; inView: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null)

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el   = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x    = (e.clientX - rect.left) / rect.width  - 0.5
    const y    = (e.clientY - rect.top)  / rect.height - 0.5
    el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 7}deg) translateY(-4px)`
  }

  function handleMouseLeave(e: React.MouseEvent<HTMLDivElement>) {
    const el = cardRef.current
    if (!el) return
    el.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) translateY(0px)'
    e.currentTarget.style.boxShadow = '0 4px 28px rgba(205,180,219,0.1)'
  }

  const { title, tagline, color, metric, metricLabel, price, icon, features } = service

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: (index % 3) * 0.1 + Math.floor(index / 3) * 0.14,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <div
        ref={cardRef}
        className="group relative rounded-3xl overflow-hidden h-full flex flex-col"
        style={{
          background:           'rgba(255,255,255,0.45)',
          backdropFilter:       'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border:               `1px solid ${color}55`,
          boxShadow:            '0 4px 28px rgba(205,180,219,0.1)',
          transition:           'transform 0.16s ease, box-shadow 0.22s ease',
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={e => (e.currentTarget.style.boxShadow = `0 16px 56px ${color}44`)}
        onMouseLeave={handleMouseLeave}
      >
        {/* Color strip */}
        <div className="h-1 shrink-0" style={{ background: color }} />

        {/* Corner glow */}
        <div
          className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{ background: `radial-gradient(circle, ${color}60 0%, transparent 70%)` }}
        />

        <div className="p-7 flex flex-col flex-1">
          {/* Icon + metric row */}
          <div className="flex items-start justify-between mb-5">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{
                background: `${color}40`,
                border:     `1px solid ${color}66`,
                color:      'rgb(60,20,80)',
              }}
            >
              {icon}
            </div>

            <div
              className="flex flex-col items-end rounded-2xl px-3 py-2"
              style={{ background: `${color}25`, border: `1px solid ${color}40` }}
            >
              <span
                className="text-xl font-bold text-purple-950 leading-none"
                style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
              >
                {metric}
              </span>
              <span className="text-[9px] text-purple-700/55 font-semibold uppercase tracking-wide mt-0.5 text-right leading-snug max-w-[80px]">
                {metricLabel}
              </span>
            </div>
          </div>

          {/* Title */}
          <h3
            className="text-xl font-bold text-purple-950 mb-1.5"
            style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
          >
            {title}
          </h3>
          <p className="text-sm text-purple-800/60 leading-relaxed mb-5">{tagline}</p>

          {/* Features */}
          <ul className="space-y-2 mb-6 flex-1">
            {features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5 text-sm text-purple-800/70">
                <svg
                  width="14" height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={color}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 shrink-0"
                >
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                {feat}
              </li>
            ))}
          </ul>

          {/* Price + CTA */}
          <div className="flex items-center justify-between pt-5" style={{ borderTop: `1px solid ${color}35` }}>
            <span className="text-sm font-bold text-purple-900/70">{price}</span>
            <Link
              href="/contact"
              className="rounded-full px-4 py-2 text-xs font-bold transition-all duration-200 hover:scale-[1.04] active:scale-[0.97]"
              style={{
                background: `${color}55`,
                border:     `1px solid ${color}80`,
                color:      'rgb(40,15,60)',
              }}
            >
              Get a quote →
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ─────────────────────────────────────────────────────────────
// SERVICES GRID
// ─────────────────────────────────────────────────────────────
export function ServicesGrid() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section ref={ref} className="py-20 px-6">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-14"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-purple-600/55 mb-3">
            What We Build
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold text-purple-950 mb-3"
            style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
          >
            Every service your business needs.
          </h2>
          <p className="text-purple-800/60 max-w-lg mx-auto">
            One partner. Complete digital stack. All backed by our 90-day results guarantee.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((svc, i) => (
            <ServiceCard key={svc.title} service={svc} index={i} inView={inView} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div
            className="inline-flex flex-col sm:flex-row items-center gap-4 rounded-3xl px-10 py-7"
            style={{
              background:           'rgba(255,255,255,0.5)',
              backdropFilter:       'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border:               '1px solid rgba(205,180,219,0.45)',
              boxShadow:            '0 8px 48px rgba(205,180,219,0.18)',
            }}
          >
            <div className="text-center sm:text-left">
              <p
                className="text-lg font-bold text-purple-950"
                style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
              >
                Not sure which service you need?
              </p>
              <p className="text-sm text-purple-800/60 mt-0.5">
                Book a free 30-minute strategy call. We&apos;ll tell you exactly what to do.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 rounded-2xl px-6 py-3 text-sm font-bold text-purple-950 transition-all duration-200 hover:scale-[1.04] hover:-translate-y-0.5 active:scale-[0.97]"
              style={{
                background: 'rgba(255,175,204,0.88)',
                border:     '1px solid rgba(255,255,255,0.5)',
                boxShadow:  '0 4px 24px rgba(255,175,204,0.4)',
              }}
            >
              Book free strategy call →
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
