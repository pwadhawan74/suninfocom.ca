'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MultiStepForm }   from '@/components/contact/MultiStepForm'

// ─────────────────────────────────────────────────────────────
// CONTACT INFO — edit here
// ─────────────────────────────────────────────────────────────
const CONTACT_CARDS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    label: 'Email',
    value: 'hello@suninfocom.ca',
    href:  'mailto:hello@suninfocom.ca',
    color: '#CDB4DB',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.6 19.79 19.79 0 0 1 1.61 5.1 2 2 0 0 1 3.6 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.9a16 16 0 0 0 6 6l.82-.82a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 18.92v-2z"/>
      </svg>
    ),
    label: 'Phone',
    value: '+1 (647) 123-4567',
    href:  'tel:+16471234567',
    color: '#BDE0FE',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
      </svg>
    ),
    label: 'WhatsApp',
    value: 'Chat now',
    href:  'https://wa.me/16471234567',
    color: '#A2D2FF',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: 'Office',
    value: 'Toronto, Ontario, Canada',
    href:  'https://maps.google.com/?q=Toronto+Ontario+Canada',
    color: '#FFC8DD',
  },
]

const EXPECT_STEPS = [
  { num: '01', title: 'We reply within 1 business day', desc: 'Often within hours. You\'ll get a real human, not a bot.' },
  { num: '02', title: 'Free 30-minute strategy call', desc: 'We learn about your goals and share honest, no-pressure recommendations.' },
  { num: '03', title: 'Custom roadmap delivered', desc: 'A clear plan with timeline, deliverables, and fixed pricing — before any commitment.' },
]

export default function ContactPage() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <main className="relative overflow-hidden">

      {/* Ambient background orbs */}
      <div
        className="pointer-events-none fixed inset-0 -z-10"
        aria-hidden
      >
        <div
          className="absolute top-20 -left-32 w-[500px] h-[500px] rounded-full opacity-30"
          style={{ background: 'radial-gradient(circle, #CDB4DB 0%, transparent 70%)', filter: 'blur(60px)' }}
        />
        <div
          className="absolute bottom-32 -right-24 w-[400px] h-[400px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #A2D2FF 0%, transparent 70%)', filter: 'blur(50px)' }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(ellipse, #FFC8DD 0%, transparent 70%)', filter: 'blur(80px)' }}
        />
      </div>

      {/* ── Page hero ─────────────────────────────────── */}
      <section ref={ref} className="pt-24 pb-12 px-6">
        <div className="mx-auto max-w-6xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-[11px] font-bold uppercase tracking-[0.22em] text-purple-700/55 mb-4"
          >
            Let&apos;s Talk
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.06 }}
            className="text-4xl md:text-5xl font-bold text-purple-950 mb-4"
            style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
          >
            Start your 90-day journey
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="text-purple-800/60 max-w-lg mx-auto"
          >
            Book a free strategy call or fill out the form. No commitment, no pressure — just honest advice.
          </motion.p>
        </div>
      </section>

      {/* ── Two-column layout ─────────────────────────── */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-10 items-start">

          {/* LEFT — Multi-step form */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <MultiStepForm />
          </motion.div>

          {/* RIGHT — Calendly + info + expect */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 lg:sticky lg:top-24"
          >

            {/* ── Calendly card ─────────────────────── */}
            <div
              className="rounded-3xl overflow-hidden"
              style={{
                background:           'rgba(255,255,255,0.55)',
                backdropFilter:       'blur(18px)',
                WebkitBackdropFilter: 'blur(18px)',
                border:               '1px solid rgba(205,180,219,0.45)',
                boxShadow:            '0 8px 48px rgba(205,180,219,0.18)',
              }}
            >
              <div className="h-0.5" style={{ background: 'linear-gradient(90deg, #CDB4DB, #BDE0FE, #FFAFCC)' }} />
              <div className="p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-purple-700/55 mb-1.5">
                  Prefer to book directly?
                </p>
                <p
                  className="text-lg font-bold text-purple-950 mb-4"
                  style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
                >
                  Pick a time that works for you
                </p>
                <div
                  className="rounded-2xl overflow-hidden"
                  style={{ height: '460px', background: 'rgba(255,255,255,0.5)' }}
                >
                  <iframe
                    src="https://calendly.com/suninfocom/strategy"
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    title="Book a strategy call"
                    style={{ border: 'none' }}
                  />
                </div>
                <p className="mt-2.5 text-[10px] text-purple-700/40 text-center">
                  Powered by Calendly · Replace the URL with your real booking link
                </p>
              </div>
            </div>

            {/* ── Contact info cards ────────────────── */}
            <div
              className="rounded-3xl p-5"
              style={{
                background:           'rgba(255,255,255,0.5)',
                backdropFilter:       'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
                border:               '1px solid rgba(205,180,219,0.4)',
                boxShadow:            '0 4px 32px rgba(205,180,219,0.14)',
              }}
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-purple-700/55 mb-4">
                Get in touch directly
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {CONTACT_CARDS.map(({ icon, label, value, href, color }, i) => (
                  <motion.a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    initial={{ opacity: 0, y: 12 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.07 }}
                    whileHover={{ y: -2 }}
                    className="flex flex-col gap-2 rounded-2xl p-3.5 transition-all duration-200"
                    style={{
                      background: `${color}18`,
                      border:     `1px solid ${color}44`,
                    }}
                    onMouseEnter={e => (e.currentTarget.style.boxShadow = `0 4px 20px ${color}40`)}
                    onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
                  >
                    <span style={{ color: 'rgb(80,30,100)' }}>{icon}</span>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-purple-700/50">
                        {label}
                      </p>
                      <p className="text-xs font-bold text-purple-950 mt-0.5 leading-snug">{value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* ── What to expect ───────────────────── */}
            <div
              className="rounded-3xl p-5"
              style={{
                background:           'rgba(255,255,255,0.5)',
                backdropFilter:       'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
                border:               '1px solid rgba(205,180,219,0.4)',
                boxShadow:            '0 4px 32px rgba(205,180,219,0.14)',
              }}
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-purple-700/55 mb-4">
                What happens next
              </p>
              <div className="space-y-4">
                {EXPECT_STEPS.map(({ num, title, desc }, i) => (
                  <motion.div
                    key={num}
                    initial={{ opacity: 0, x: -12 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.45 + i * 0.1 }}
                    className="flex gap-3.5 items-start"
                  >
                    <div
                      className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-[11px] font-bold"
                      style={{
                        background: i === 0 ? 'rgba(205,180,219,0.35)' : i === 1 ? 'rgba(189,224,254,0.35)' : 'rgba(255,200,221,0.35)',
                        border:     i === 0 ? '1px solid rgba(205,180,219,0.5)' : i === 1 ? '1px solid rgba(189,224,254,0.5)' : '1px solid rgba(255,200,221,0.5)',
                        color: 'rgb(70,20,100)',
                      }}
                    >
                      {num}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-purple-950 leading-snug">{title}</p>
                      <p className="text-xs text-purple-800/55 mt-0.5 leading-relaxed">{desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Response time badge */}
              <div
                className="mt-5 flex items-center gap-2.5 rounded-2xl px-4 py-3"
                style={{ background: 'rgba(162,210,255,0.15)', border: '1px solid rgba(162,210,255,0.35)' }}
              >
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse shrink-0" />
                <p className="text-xs text-purple-800/70">
                  <span className="font-semibold text-purple-900">We&apos;re online.</span> Average reply time: 2–4 hours.
                </p>
              </div>
            </div>

          </motion.div>
        </div>
      </section>

    </main>
  )
}
