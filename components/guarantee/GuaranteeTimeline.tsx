'use client'
import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence, animate } from 'framer-motion'
import dynamic from 'next/dynamic'

const MiniOrbCanvas = dynamic(() => import('@/components/ui/MiniOrbCanvas'), { ssr: false })

// ─────────────────────────────────────────────────────────────
// TIMELINE DATA — edit here
// ─────────────────────────────────────────────────────────────
const STEPS = [
  {
    phase:     'Week 1',
    title:     'Strategy & Discovery',
    desc:      'Free consultation. We map your goals, competitors, and target audience to build a clear plan.',
    color:     '#A2D2FF',
    highlight: false,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
      </svg>
    ),
  },
  {
    phase:     'Month 1',
    title:     'Design & Build',
    desc:      'We design, develop, and test your website. You review and approve every step — no surprises, ever.',
    color:     '#BDE0FE',
    highlight: false,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
      </svg>
    ),
  },
  {
    phase:     'Month 2',
    title:     'Launch & Optimise',
    desc:      'Site goes live. SEO structure, page speed, and content are fully optimised so Google pays attention.',
    color:     '#CDB4DB',
    highlight: false,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
      </svg>
    ),
  },
  {
    phase:     'Month 3',
    title:     'Results Guaranteed',
    desc:      'Google indexing completes. Your site reaches page 1 — or we keep working for free until it does.',
    color:     '#FFC8DD',
    highlight: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
        <polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    ),
  },
]

// ─────────────────────────────────────────────────────────────
// FAQ DATA — edit here
// ─────────────────────────────────────────────────────────────
const FAQS = [
  {
    q: 'What if you genuinely can\'t get me to page 1?',
    a: 'It\'s never happened — but if it did, we\'d keep working at zero additional charge until we deliver. Our guarantee is not time-limited after the 90 days start.',
  },
  {
    q: 'What counts as "measurable results"?',
    a: 'A top-3 Google ranking for at least one primary keyword agreed upon in the discovery session, plus a measurable increase in organic visitors. We define the KPIs together on day one.',
  },
  {
    q: 'Does the guarantee apply to all industries?',
    a: 'Yes. We\'ve delivered for restaurants, law firms, e-commerce stores, healthcare providers, and real estate agents. Highly competitive niches may take the full 90 days.',
  },
  {
    q: 'What do I need to provide?',
    a: 'Just your time for one discovery call, access to your current domain or hosting, and approval at each project milestone. We handle everything else.',
  },
  {
    q: 'How is the 90 days counted?',
    a: 'The clock starts on the day your site goes live — not from the date of our first call. You get the full 90-day window after launch.',
  },
  {
    q: 'Can I cancel partway through?',
    a: 'You can pause or cancel at any milestone checkpoint. We only ask for payment at each milestone once you\'ve approved that stage. No surprise invoices, ever.',
  },
]

// ─────────────────────────────────────────────────────────────
// TRUST BADGES
// ─────────────────────────────────────────────────────────────
const BADGES = [
  {
    label: 'No hidden fees',
    color: '#BDE0FE',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
  },
  {
    label: '90-day guarantee',
    color: '#CDB4DB',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <polyline points="9 12 11 14 15 10"/>
      </svg>
    ),
  },
  {
    label: 'Canadian company',
    color: '#FFC8DD',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
  },
  {
    label: 'Since 2012',
    color: '#A2D2FF',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ),
  },
]

// ─────────────────────────────────────────────────────────────
// ANIMATED 90-DAY COUNTER
// ─────────────────────────────────────────────────────────────
function DayCounter() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [count, setCount] = useState(0)
  const hasRun = useRef(false)

  useEffect(() => {
    if (!inView || hasRun.current) return
    hasRun.current = true
    const ctrl = animate(0, 90, {
      duration: 2.8,
      ease: 'easeOut',
      onUpdate: (v) => setCount(Math.round(v)),
    })
    return () => ctrl.stop()
  }, [inView])

  return (
    <div ref={ref} className="flex flex-col items-center">
      <div
        className="relative w-32 h-32 rounded-full flex items-center justify-center mb-4"
        style={{
          background: 'radial-gradient(circle, rgba(255,200,221,0.5) 0%, rgba(205,180,219,0.3) 60%, transparent 80%)',
          boxShadow:  '0 0 0 12px rgba(255,200,221,0.12), 0 0 48px rgba(205,180,219,0.25)',
        }}
      >
        {/* Spinning ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-2"
          style={{ borderColor: 'transparent', borderTopColor: '#FFC8DD' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute inset-2 rounded-full border"
          style={{ borderColor: 'transparent', borderTopColor: '#CDB4DB' }}
          animate={{ rotate: -360 }}
          transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
        />

        <div className="text-center relative z-10">
          <span
            className="text-5xl font-bold text-purple-950 tabular-nums leading-none"
            style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
          >
            {count}
          </span>
          <br />
          <span className="text-xs font-bold uppercase tracking-widest text-purple-600/65">days</span>
        </div>
      </div>
      <p className="text-sm font-semibold text-purple-800/70">Results by day 90 — guaranteed</p>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// TIMELINE CARD
// ─────────────────────────────────────────────────────────────
function TimelineCard({ step, index }: { step: typeof STEPS[0]; index: number }) {
  const ref    = useRef(null)
  const inV    = useInView(ref, { once: true, margin: '-80px' })
  const isLeft = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -56 : 56 }}
      animate={inV ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`flex items-center gap-6 md:gap-10 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
    >
      <div
        className="flex-1 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 cursor-default"
        style={{
          background:           step.highlight ? 'rgba(255,255,255,0.82)' : 'rgba(255,255,255,0.52)',
          backdropFilter:       'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border:               step.highlight
            ? '2px solid rgba(255,175,204,0.65)'
            : `1px solid ${step.color}55`,
          boxShadow:            step.highlight
            ? '0 6px 40px rgba(255,175,204,0.22)'
            : `0 4px 24px ${step.color}22`,
          transform: `perspective(800px) rotateY(${isLeft ? '3deg' : '-3deg'})`,
        }}
      >
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-purple-600/55 mb-2">{step.phase}</p>
        <h3
          className="text-xl font-bold text-purple-950 mb-2"
          style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
        >
          {step.title}
        </h3>
        <p className="text-sm text-purple-800/62 leading-relaxed">{step.desc}</p>
      </div>

      <div
        className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
        style={{
          background: step.color,
          boxShadow:  `0 0 0 7px rgba(255,255,255,0.65), 0 4px 22px ${step.color}99`,
          color:      'rgb(60,30,80)',
        }}
      >
        {step.icon}
      </div>

      <div className="flex-1" />
    </motion.div>
  )
}

// ─────────────────────────────────────────────────────────────
// FAQ ACCORDION
// ─────────────────────────────────────────────────────────────
function FAQItem({ q, a, index, inView }: { q: string; a: string; index: number; inView: boolean }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.07, ease: 'easeOut' }}
      className="rounded-2xl overflow-hidden"
      style={{ border: '1px solid rgba(205,180,219,0.38)' }}
    >
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-6 py-5 text-left transition-colors duration-150"
        style={{ background: open ? 'rgba(205,180,219,0.22)' : 'rgba(255,255,255,0.5)' }}
      >
        <span className="text-sm font-semibold text-purple-950 pr-4">{q}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-purple-600/60 flex-shrink-0 text-xl leading-none"
        >
          +
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className="px-6 py-4 text-sm text-purple-800/70 leading-relaxed"
              style={{ background: 'rgba(255,255,255,0.38)' }}>
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// ─────────────────────────────────────────────────────────────
// EXPORT
// ─────────────────────────────────────────────────────────────
export function GuaranteeTimeline() {
  const quoteRef = useRef(null)
  const faqRef   = useRef(null)
  const quoteInV = useInView(quoteRef, { once: true, margin: '-60px' })
  const faqInV   = useInView(faqRef,   { once: true, margin: '-60px' })

  return (
    <section className="py-20 px-6 relative overflow-hidden">

      {/* Ambient Lumina orbs */}
      <div className="absolute right-[-80px] top-[6%] w-64 h-64 opacity-25 pointer-events-none" aria-hidden="true">
        <MiniOrbCanvas />
      </div>
      <div className="absolute left-[-60px] bottom-[10%] w-44 h-44 opacity-18 pointer-events-none" aria-hidden="true">
        <MiniOrbCanvas />
      </div>

      <div className="mx-auto max-w-3xl">

        {/* ── Animated 90-day counter ───────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={quoteInV ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex justify-center mb-16"
        >
          <DayCounter />
        </motion.div>

        {/* ── EXACT GUARANTEE TEXT (do not modify this quote) ── */}
        <motion.div
          ref={quoteRef}
          initial={{ opacity: 0, y: 40 }}
          animate={quoteInV ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl p-10 md:p-14 mb-24 text-center relative overflow-hidden"
          style={{
            background:           'rgba(255,255,255,0.58)',
            backdropFilter:       'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border:               '2px solid rgba(205,180,219,0.52)',
            boxShadow:            '0 12px 60px rgba(205,180,219,0.22)',
          }}
        >
          {/* Shine overlay */}
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at 25% 20%, rgba(162,210,255,0.18) 0%, transparent 55%)' }} />

          {/* Lumina glow icon */}
          <div className="relative w-16 h-16 mx-auto mb-7">
            <div className="absolute inset-0 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(162,210,255,0.45) 0%, transparent 70%)', animation: 'pulse 3s ease-in-out infinite' }} />
            <div className="relative w-16 h-16 rounded-full flex items-center justify-center"
              style={{ background: 'var(--babypink)', boxShadow: '0 0 0 8px rgba(255,200,221,0.22)' }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgb(80,30,100)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
          </div>

          {/* ⚠ EXACT GUARANTEE TEXT — do not modify the quote below */}
          <blockquote
            className="text-xl md:text-2xl font-bold text-purple-950 leading-relaxed relative"
            style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
          >
            &ldquo;We guarantee measurable results in 90 days. Google indexing
            can take up to 3 months. We won&apos;t take further payments until
            your website is on the first page of Google.&rdquo;
          </blockquote>

          <p className="mt-6 text-sm text-purple-800/55 font-medium tracking-wide relative">
            — Sun Infocom, Est. 2012
          </p>

          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            {[
              { val: '90', label: 'Day window' },
              { val: '0',  label: 'Extra charge if late' },
              { val: '12+', label: 'Years kept' },
            ].map(({ val, label }) => (
              <div
                key={label}
                className="rounded-2xl px-5 py-3 text-center"
                style={{ background: 'rgba(205,180,219,0.22)', border: '1px solid rgba(205,180,219,0.4)' }}
              >
                <p
                  className="text-2xl font-bold text-purple-950"
                  style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
                >
                  {val}
                </p>
                <p className="text-[10px] text-purple-700/55 font-semibold uppercase tracking-wide">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Timeline ──────────────────────────────────────── */}
        <div className="relative mb-24">
          <div
            className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 pointer-events-none"
            style={{ background: 'linear-gradient(to bottom, #A2D2FF, #CDB4DB 50%, #FFC8DD)' }}
            aria-hidden="true"
          />
          <div className="space-y-14">
            {STEPS.map((step, i) => (
              <TimelineCard key={step.phase} step={step} index={i} />
            ))}
          </div>
        </div>

        {/* ── Trust badges ──────────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24">
          {BADGES.map(({ icon, label, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3, transition: { duration: 0.18 } }}
              className="flex flex-col items-center gap-2.5 rounded-2xl p-5 text-center cursor-default"
              style={{
                background:           'rgba(255,255,255,0.48)',
                backdropFilter:       'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                border:               `1px solid ${color}55`,
              }}
            >
              <div className="text-purple-700/70">{icon}</div>
              <span className="text-[11px] font-semibold text-purple-900 uppercase tracking-wide">{label}</span>
            </motion.div>
          ))}
        </div>

        {/* ── FAQ ───────────────────────────────────────────── */}
        <div ref={faqRef}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={faqInV ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-10"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-purple-600/55 mb-3">FAQ</p>
            <h2
              className="text-3xl font-bold text-purple-950"
              style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
            >
              Common questions about the guarantee
            </h2>
          </motion.div>

          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <FAQItem key={faq.q} q={faq.q} a={faq.a} index={i} inView={faqInV} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={faqInV ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mt-12"
          >
            <p className="text-sm text-purple-800/55 mb-5">Still have questions? We reply within 1 business day.</p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold text-purple-950 transition-all hover:scale-105 hover:-translate-y-0.5"
              style={{ background: 'rgba(255,175,204,0.88)', boxShadow: '0 4px 24px rgba(255,175,204,0.4)' }}
            >
              Ask us anything →
            </a>
          </motion.div>
        </div>

      </div>

      <style>{`@keyframes pulse { 0%,100%{transform:scale(1);opacity:.45} 50%{transform:scale(1.5);opacity:.15} }`}</style>
    </section>
  )
}
