'use client'
import { useState, useMemo, useRef, useEffect } from 'react'
import Link from 'next/link'
import { motion, animate, useInView, AnimatePresence } from 'framer-motion'

// ─────────────────────────────────────────────────────────────
// CONFIG — edit here
// ─────────────────────────────────────────────────────────────
const USD_RATE = 0.74  // CAD → USD

const ACCESS_CODES: Record<string, { label: string; discount: number }> = {
  DIRECT:       { label: 'Direct Client — 10% off applied',    discount: 0.10 },
  PARTNER50:    { label: 'Partner Rate  — 50% off applied',    discount: 0.50 },
  REFERRAL2025: { label: 'Referral Special — 15% off applied', discount: 0.15 },
}

const PACKAGES = [
  {
    name:   'Starter',
    range:  'CA$1,500 – $3,500',
    color:  '#BDE0FE',
    tag:    'Most Popular',
    tagShow: false,
    items: [
      '5-page responsive website',
      'Basic on-page SEO',
      'SSL + Canadian hosting (1 yr)',
      'Contact form + analytics',
      '30-day post-launch support',
    ],
  },
  {
    name:   'Growth',
    range:  'CA$4,000 – $8,000',
    color:  '#CDB4DB',
    tag:    'Most Popular',
    tagShow: true,
    items: [
      '10-page custom website',
      'Full SEO + 90-day guarantee',
      'Google Analytics + Search Console',
      'Blog + content setup',
      '3 months dedicated support',
    ],
  },
  {
    name:   'Enterprise',
    range:  'CA$10,000+',
    color:  '#FFC8DD',
    tag:    'Custom',
    tagShow: false,
    items: [
      'Custom web + mobile app',
      'Google Cloud infrastructure',
      'Advanced SEO + PPC management',
      'CRM + third-party integrations',
      'Dedicated account manager',
    ],
  },
]

// ─────────────────────────────────────────────────────────────
// ANIMATED NUMBER
// ─────────────────────────────────────────────────────────────
function AnimatedNumber({ value, format }: { value: number; format: (n: number) => string }) {
  const [display, setDisplay] = useState(value)
  const prev = useRef(value)

  useEffect(() => {
    const from = prev.current
    prev.current = value
    const ctrl = animate(from, value, {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(v),
    })
    return () => ctrl.stop()
  }, [value])

  return <>{format(display)}</>
}

// ─────────────────────────────────────────────────────────────
// SLIDER
// ─────────────────────────────────────────────────────────────
function Slider({
  label, hint, value, min, max, step, prefix, suffix, onChange, color,
}: {
  label: string; hint?: string; value: number
  min: number; max: number; step: number
  prefix?: string; suffix?: string
  onChange: (v: number) => void
  color?: string
}) {
  const pct = ((value - min) / (max - min)) * 100

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-sm font-semibold text-purple-800/80">{label}</span>
          {hint && <span className="ml-2 text-[11px] text-purple-600/50">{hint}</span>}
        </div>
        <span
          className="text-sm font-bold text-purple-950 px-3 py-1 rounded-full tabular-nums"
          style={{ background: `${color || '#CDB4DB'}44` }}
        >
          {prefix}{Math.round(value).toLocaleString()}{suffix}
        </span>
      </div>

      <div className="relative h-2.5 rounded-full" style={{ background: 'rgba(162,210,255,0.22)' }}>
        <div
          className="absolute left-0 top-0 h-full rounded-full"
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${color || '#BDE0FE'}, #CDB4DB)`,
            transition: 'width 50ms linear',
          }}
        />
        <input
          type="range" min={min} max={max} step={step} value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          aria-label={label}
        />
        <div
          className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full shadow-md border-2 border-white pointer-events-none"
          style={{
            left: `calc(${pct}% - 10px)`,
            background: color || 'var(--lavender)',
            boxShadow: `0 0 12px ${color || '#CDB4DB'}88`,
            transition: 'left 50ms linear',
          }}
        />
      </div>

      <div className="flex justify-between text-[10px] text-purple-700/40 tabular-nums">
        <span>{prefix}{min.toLocaleString()}{suffix}</span>
        <span>{prefix}{max.toLocaleString()}{suffix}</span>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// STAT CARD
// ─────────────────────────────────────────────────────────────
function StatCard({ label, value, color, tooltip, big }: {
  label: string; value: React.ReactNode; color: string; tooltip?: string; big?: boolean
}) {
  const [tip, setTip] = useState(false)
  return (
    <div
      className="rounded-2xl p-5 text-center relative"
      style={{
        background: color,
        boxShadow: `0 4px 24px ${color}88`,
      }}
    >
      <p
        className={`font-bold text-purple-950 mb-1 tabular-nums leading-tight ${big ? 'text-3xl' : 'text-2xl'}`}
        style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
      >
        {value}
      </p>
      <p className="text-xs text-purple-800/70 font-medium leading-tight">{label}</p>

      {tooltip && (
        <button
          className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full text-[10px] font-bold text-purple-950 flex items-center justify-center transition-all hover:scale-110"
          style={{ background: 'rgba(255,255,255,0.7)' }}
          onClick={() => setTip(v => !v)}
          aria-label="More info"
        >
          ?
        </button>
      )}

      <AnimatePresence>
        {tip && tooltip && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute -top-14 left-1/2 -translate-x-1/2 z-30 px-3 py-2 rounded-xl text-[11px] font-medium whitespace-nowrap"
            style={{ background: 'rgba(46,20,60,0.9)', backdropFilter: 'blur(8px)', color: 'white' }}
          >
            {tooltip}
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 rotate-45"
              style={{ background: 'rgba(46,20,60,0.9)', marginTop: '-4px' }} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// LIVE BAR CHART — animates instantly on value change
// ─────────────────────────────────────────────────────────────
function LiveBar({ label, value, max, gradient, topLabel }: {
  label: string; value: number; max: number; gradient: string; topLabel: string
}) {
  const pct = Math.min(Math.max((value / max) * 100, 2), 100)

  return (
    <div className="flex flex-col items-center gap-2 flex-1">
      <p className="text-xs font-bold text-purple-950 tabular-nums">{topLabel}</p>
      <div className="w-full relative rounded-2xl overflow-hidden" style={{ height: '160px', background: 'rgba(205,180,219,0.12)' }}>
        <motion.div
          className="absolute bottom-0 left-0 right-0 rounded-t-2xl"
          style={{ background: gradient }}
          animate={{ height: `${pct}%` }}
          transition={{ type: 'spring', stiffness: 160, damping: 22 }}
        />
        {/* Grid lines */}
        {[25, 50, 75].map(p => (
          <div
            key={p}
            className="absolute left-0 right-0 h-px"
            style={{ bottom: `${p}%`, background: 'rgba(255,255,255,0.35)' }}
          />
        ))}
      </div>
      <span className="text-[11px] font-medium text-purple-800/65 text-center leading-tight">
        {label}
      </span>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// PACKAGE CARDS
// ─────────────────────────────────────────────────────────────
function PackageCard({ pkg, index, inView }: { pkg: typeof PACKAGES[0]; index: number; inView: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null)

  function handleMouseMove(e: React.MouseEvent) {
    const el = cardRef.current; if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width  - 0.5
    const y = (e.clientY - r.top)  / r.height - 0.5
    el.style.transform = `perspective(700px) rotateY(${x * 12}deg) rotateX(${-y * 8}deg) translateY(-5px)`
  }
  function handleMouseLeave() {
    if (cardRef.current) cardRef.current.style.transform = 'perspective(700px) rotateY(0) rotateX(0)'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="relative"
    >
      {pkg.tagShow && (
        <div
          className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10 px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide text-purple-950"
          style={{ background: pkg.color, boxShadow: `0 4px 16px ${pkg.color}88` }}
        >
          {pkg.tag}
        </div>
      )}

      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="rounded-3xl overflow-hidden h-full"
        style={{
          background:           'rgba(255,255,255,0.55)',
          backdropFilter:       'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          border:               pkg.tagShow ? `2px solid ${pkg.color}` : `1px solid ${pkg.color}66`,
          boxShadow:            pkg.tagShow ? `0 8px 48px ${pkg.color}44` : '0 4px 24px rgba(205,180,219,0.12)',
          transition: 'transform 0.18s ease',
        }}
      >
        <div className="h-1.5" style={{ background: pkg.color }} />
        <div className="p-7">
          <h3
            className="text-xl font-bold text-purple-950 mb-1"
            style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
          >
            {pkg.name}
          </h3>
          <p
            className="text-sm font-bold mb-6"
            style={{ color: pkg.color.replace('#', 'rgba(').replace(/(.{2})(.{2})(.{2})/, '') }}
          >
            <span className="text-purple-950 text-base">{pkg.range}</span>
            <span className="text-purple-600/50 font-normal text-xs ml-1">CAD</span>
          </p>

          <ul className="space-y-2.5 mb-7">
            {pkg.items.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-purple-800/75">
                <div
                  className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: `${pkg.color}55` }}
                >
                  <svg width="9" height="9" viewBox="0 0 12 12" fill="none" stroke="rgb(60,20,80)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="2 6 5 9 10 3"/>
                  </svg>
                </div>
                {item}
              </li>
            ))}
          </ul>

          <Link
            href="/contact"
            className="block text-center rounded-2xl px-4 py-3 text-sm font-bold text-purple-950 transition-all duration-200 hover:scale-[1.03] hover:-translate-y-0.5"
            style={{
              background: `${pkg.color}55`,
              border:     `1px solid ${pkg.color}88`,
            }}
          >
            Get a custom quote →
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

// ─────────────────────────────────────────────────────────────
// MAIN
// ─────────────────────────────────────────────────────────────
const DEFAULTS = { customerWorth: 5_000, newCustomers: 5, currentRevenue: 10_000 }

export function ROICalculator() {
  const [customerWorth,  setCustomerWorth]  = useState(DEFAULTS.customerWorth)
  const [newCustomers,   setNewCustomers]   = useState(DEFAULTS.newCustomers)
  const [currentRevenue, setCurrentRevenue] = useState(DEFAULTS.currentRevenue)
  const [currency, setCurrency] = useState<'CAD' | 'USD'>('CAD')
  const [code, setCode]         = useState('')
  const [status, setStatus]     = useState<null | 'valid' | 'invalid'>(null)
  const [codeInfo, setCodeInfo] = useState<{ label: string; discount: number } | null>(null)

  const fx  = currency === 'USD' ? USD_RATE : 1
  const sym = currency === 'CAD' ? 'CA$' : '$'
  const fmt = (n: number) => `${sym}${Math.round(n * fx).toLocaleString()}`

  const { growth, investment, payback, costPerCustomer, annualImpact } = useMemo(() => {
    const growth          = customerWorth * newCustomers
    const rawInvest       = Math.max(growth * 0.05, 1_500)
    const discount        = codeInfo?.discount ?? 0
    const investment      = rawInvest * (1 - discount)
    const payback         = Math.min(Math.round((investment * 30) / Math.max(growth, 1)), 90)
    const costPerCustomer = investment / Math.max(newCustomers, 1)
    const annualImpact    = growth * 12 - investment
    return { growth, investment, payback, costPerCustomer, annualImpact }
  }, [customerWorth, newCustomers, codeInfo])

  const chartMax = Math.max(currentRevenue + growth, 1)

  function applyCode() {
    const k = code.trim().toUpperCase()
    if (ACCESS_CODES[k]) { setStatus('valid');   setCodeInfo(ACCESS_CODES[k]) }
    else                  { setStatus('invalid'); setCodeInfo(null) }
  }

  const secRef  = useRef(null)
  const pkgRef  = useRef(null)
  const inView  = useInView(secRef,  { once: true, margin: '-60px' })
  const pkgView = useInView(pkgRef,  { once: true, margin: '-60px' })

  return (
    <div className="space-y-12">

      {/* ── ROI Calculator ──────────────────────────────────── */}
      <div ref={secRef} className="mx-auto max-w-4xl px-6 pt-4 space-y-8">

        {/* Currency toggle */}
        <motion.div
          className="flex justify-end"
          initial={{ opacity: 0, y: -10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
        >
          <div className="inline-flex rounded-full p-1 gap-1" style={{ background: 'rgba(205,180,219,0.35)' }}>
            {(['CAD', 'USD'] as const).map((c) => (
              <button
                key={c}
                onClick={() => setCurrency(c)}
                className="rounded-full px-5 py-1.5 text-xs font-bold transition-all duration-200"
                style={{
                  background:  currency === c ? 'var(--lavender)' : 'transparent',
                  color:       currency === c ? 'rgb(30,20,40)' : 'rgba(88,28,135,0.55)',
                  boxShadow:   currency === c ? '0 2px 10px rgba(0,0,0,0.09)' : 'none',
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Sliders card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="rounded-3xl p-8 space-y-8"
          style={{
            background:           'rgba(255,255,255,0.52)',
            backdropFilter:       'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border:               '1px solid rgba(205,180,219,0.42)',
            boxShadow:            '0 8px 48px rgba(205,180,219,0.18)',
          }}
        >
          <h2 className="text-2xl font-bold text-purple-950"
            style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}>
            Your Numbers
          </h2>
          <Slider label="Average customer lifetime value" hint="Per client"
            value={customerWorth} min={500} max={50_000} step={500}
            prefix={sym} onChange={setCustomerWorth} color="#CDB4DB" />
          <Slider label="New customers per month" hint="Target growth"
            value={newCustomers} min={1} max={50} step={1}
            suffix=" customers" onChange={setNewCustomers} color="#BDE0FE" />
          <Slider label="Current monthly revenue"
            value={currentRevenue} min={0} max={100_000} step={1_000}
            prefix={sym} onChange={setCurrentRevenue} color="#FFC8DD" />
        </motion.div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
          {[
            { label: 'Monthly growth potential', value: <AnimatedNumber value={growth * fx} format={(n) => `${sym}${Math.round(n).toLocaleString()}`} />, color: 'var(--lavender)', span: 1 },
            { label: 'Recommended investment',   value: <AnimatedNumber value={investment * fx} format={(n) => `${sym}${Math.round(n).toLocaleString()}`} />, color: 'var(--babypink)', span: 1 },
            { label: 'Payback period',           value: <AnimatedNumber value={payback} format={(n) => `${Math.round(n)}d`} />, color: 'var(--lightblue)', tooltip: 'How many days to recover the whole investment', span: 1 },
            { label: 'Cost per new customer',    value: <AnimatedNumber value={costPerCustomer * fx} format={(n) => `${sym}${Math.round(n).toLocaleString()}`} />, color: 'var(--skyblue)', span: 1 },
            { label: 'Annual net impact',        value: <AnimatedNumber value={annualImpact * fx} format={(n) => `${sym}${Math.round(n).toLocaleString()}`} />, color: 'rgb(255,175,204)', tooltip: '12-month revenue growth minus investment', span: 1, big: true },
          ].map(({ label, value, color, tooltip, big }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 22 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.07, ease: 'easeOut' }}
              className={i === 4 ? 'col-span-2 lg:col-span-1' : ''}
            >
              <StatCard label={label} value={value} color={color} tooltip={tooltip} big={big} />
            </motion.div>
          ))}
        </div>

        {/* Live bar chart */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.45, ease: 'easeOut' }}
          className="rounded-3xl p-8"
          style={{
            background:           'rgba(255,255,255,0.52)',
            backdropFilter:       'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border:               '1px solid rgba(205,180,219,0.42)',
            boxShadow:            '0 8px 48px rgba(205,180,219,0.18)',
          }}
        >
          <h3 className="text-xl font-bold text-purple-950 mb-2"
            style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}>
            Revenue comparison
          </h3>
          <p className="text-xs text-purple-700/45 mb-8">Bars update live as you move sliders.</p>
          <div className="flex items-end gap-6">
            <LiveBar label="Current" topLabel={fmt(currentRevenue)}
              value={currentRevenue} max={chartMax}
              gradient="linear-gradient(to top, #BDE0FE, #A2D2FF)" />
            <LiveBar label="With Sun Infocom" topLabel={fmt(currentRevenue + growth)}
              value={currentRevenue + growth} max={chartMax}
              gradient="linear-gradient(to top, #CDB4DB, #FFC8DD)" />
            <LiveBar label="Growth potential" topLabel={`+${fmt(growth)}`}
              value={growth} max={chartMax}
              gradient="linear-gradient(to top, #FFAFCC, #FFC8DD)" />
          </div>
          <p className="mt-5 text-[11px] text-purple-700/40 text-center">
            Projections based on your inputs. Individual results vary.
          </p>
        </motion.div>

        {/* Access code */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.55, ease: 'easeOut' }}
          className="rounded-3xl p-8"
          style={{
            background:           'rgba(255,255,255,0.52)',
            backdropFilter:       'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border:               '1px solid rgba(205,180,219,0.42)',
            boxShadow:            '0 8px 48px rgba(205,180,219,0.18)',
          }}
        >
          <h3 className="text-xl font-bold text-purple-950 mb-2"
            style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}>
            Have an access code?
          </h3>
          <p className="text-sm text-purple-800/55 mb-6">
            Enter your code to unlock a custom quote and apply your discount.
          </p>
          <div className="flex gap-3">
            <input
              type="text" value={code}
              onChange={(e) => { setCode(e.target.value.toUpperCase()); setStatus(null) }}
              onKeyDown={(e) => e.key === 'Enter' && applyCode()}
              placeholder="e.g. DIRECT"
              aria-label="Access code"
              className="flex-1 rounded-2xl px-5 py-3 text-sm font-mono font-bold text-purple-950 outline-none"
              style={{
                background: 'rgba(205,180,219,0.22)',
                border: status === 'valid' ? '2px solid rgba(162,210,255,0.9)'
                  : status === 'invalid' ? '2px solid rgba(255,175,204,0.9)'
                  : '2px solid rgba(205,180,219,0.42)',
              }}
            />
            <motion.button
              onClick={applyCode}
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              className="rounded-2xl px-6 py-3 text-sm font-bold text-purple-950"
              style={{ background: 'var(--cta)', boxShadow: '0 4px 20px rgba(255,175,204,0.35)' }}
            >
              Apply
            </motion.button>
          </div>
          <AnimatePresence mode="wait">
            {status === 'valid' && codeInfo && (
              <motion.p key="v" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="mt-3 text-sm font-semibold text-purple-700 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-sky-300 flex items-center justify-center text-white text-[11px] flex-shrink-0">✓</span>
                {codeInfo.label}
              </motion.p>
            )}
            {status === 'invalid' && (
              <motion.p key="i" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="mt-3 text-sm font-medium text-pink-600 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-pink-200 flex items-center justify-center text-pink-700 text-[11px] flex-shrink-0">✕</span>
                Invalid code. Contact us to request access.
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* ── Packages ─────────────────────────────────────────── */}
      <div ref={pkgRef} className="mx-auto max-w-5xl px-6 pb-16 space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={pkgView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-purple-600/55 mb-3">
            Service Packages
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-purple-950"
            style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}>
            Choose your starting point
          </h2>
          <p className="mt-3 text-purple-800/60 text-sm max-w-md mx-auto">
            Every package includes the ROI modelled above. Use your access code for a discounted custom quote.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
          {PACKAGES.map((pkg, i) => (
            <PackageCard key={pkg.name} pkg={pkg} index={i} inView={pkgView} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={pkgView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center text-xs text-purple-700/45 mt-4"
        >
          All prices in CAD. Final quote provided after strategy call. 90-day results guarantee on all packages.
        </motion.p>
      </div>

    </div>
  )
}
