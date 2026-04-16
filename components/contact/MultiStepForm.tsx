'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ─────────────────────────────────────────────────────────────
// TYPES & DATA — edit these lists to customise options
// ─────────────────────────────────────────────────────────────
interface FormData {
  name: string; email: string; phone: string
  company: string; website: string; industry: string
  services: string[]; budget: string; timeline: string; message: string
}

const INITIAL: FormData = {
  name: '', email: '', phone: '',
  company: '', website: '', industry: '',
  services: [], budget: '', timeline: '', message: '',
}

const SERVICES_LIST = [
  'Website Development', 'Mobile App', 'Web Hosting',
  'Google Cloud', 'Email Solutions', 'Domain Registration',
]

const BUDGETS   = ['Under CA$2,500', 'CA$2,500 – $5,000', 'CA$5,000 – $10,000', 'CA$10,000+']
const TIMELINES = ['ASAP', '1–3 months', '3–6 months', '6+ months']
const INDUSTRIES = [
  'Retail', 'Healthcare', 'Real Estate', 'Legal',
  'Restaurant & Food', 'Tech & Software', 'Non-profit', 'Other',
]

const STEPS = ['You', 'Your Business', 'Your Project']

// ─────────────────────────────────────────────────────────────
// FIELD COMPONENTS
// ─────────────────────────────────────────────────────────────
function Field({
  label, type = 'text', value, onChange, placeholder, required,
}: {
  label: string; type?: string; value: string
  onChange: (v: string) => void; placeholder?: string; required?: boolean
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-[11px] font-semibold uppercase tracking-wider text-purple-700/65">
        {label}{required && <span className="text-pink-500 ml-0.5" aria-hidden>*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        autoComplete={type === 'email' ? 'email' : type === 'tel' ? 'tel' : 'on'}
        className="w-full rounded-2xl px-4 py-3 text-sm text-purple-950 placeholder:text-purple-400/55 outline-none transition-all duration-200"
        style={{
          background:  'rgba(255,255,255,0.65)',
          border:      '1.5px solid rgba(205,180,219,0.48)',
        }}
        onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(162,210,255,0.85)')}
        onBlur={(e)  => (e.currentTarget.style.borderColor = 'rgba(205,180,219,0.48)')}
      />
    </div>
  )
}

function SelectField({
  label, value, options, onChange, required,
}: {
  label: string; value: string; options: string[]
  onChange: (v: string) => void; required?: boolean
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-[11px] font-semibold uppercase tracking-wider text-purple-700/65">
        {label}{required && <span className="text-pink-500 ml-0.5" aria-hidden>*</span>}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          className="w-full rounded-2xl px-4 py-3 text-sm text-purple-950 outline-none transition-all duration-200 appearance-none cursor-pointer pr-10"
          style={{
            background: 'rgba(255,255,255,0.65)',
            border:     '1.5px solid rgba(205,180,219,0.48)',
          }}
          onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(162,210,255,0.85)')}
          onBlur={(e)  => (e.currentTarget.style.borderColor = 'rgba(205,180,219,0.48)')}
        >
          <option value="" disabled>Select…</option>
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-purple-400 pointer-events-none text-xs">▾</span>
      </div>
    </div>
  )
}

function Textarea({
  label, value, onChange, placeholder,
}: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-[11px] font-semibold uppercase tracking-wider text-purple-700/65">
        {label}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={4}
        className="w-full rounded-2xl px-4 py-3 text-sm text-purple-950 placeholder:text-purple-400/55 outline-none transition-all duration-200 resize-none"
        style={{
          background: 'rgba(255,255,255,0.65)',
          border:     '1.5px solid rgba(205,180,219,0.48)',
        }}
        onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(162,210,255,0.85)')}
        onBlur={(e)  => (e.currentTarget.style.borderColor = 'rgba(205,180,219,0.48)')}
      />
    </div>
  )
}

// Pill toggle buttons for services
function PillGroup({
  label, options, selected, onChange,
}: {
  label: string; options: string[]; selected: string[]; onChange: (v: string[]) => void
}) {
  const toggle = (o: string) =>
    onChange(selected.includes(o) ? selected.filter((x) => x !== o) : [...selected, o])

  return (
    <div className="space-y-2.5">
      <label className="block text-[11px] font-semibold uppercase tracking-wider text-purple-700/65">
        {label}<span className="text-pink-500 ml-0.5" aria-hidden>*</span>
      </label>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = selected.includes(o)
          return (
            <button
              key={o}
              type="button"
              onClick={() => toggle(o)}
              className="rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 hover:scale-[1.03]"
              style={{
                background: on ? 'var(--lavender)' : 'rgba(255,255,255,0.65)',
                border:     on ? '1.5px solid rgba(162,210,255,0.7)' : '1.5px solid rgba(205,180,219,0.42)',
                color:      on ? 'rgb(30,20,40)' : 'rgba(88,28,135,0.6)',
                boxShadow:  on ? '0 2px 12px rgba(205,180,219,0.3)' : 'none',
              }}
            >
              {o}
            </button>
          )
        })}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// STEP CONTENT
// ─────────────────────────────────────────────────────────────
function StepContent({
  step, data, set,
}: {
  step: number
  data: FormData
  set: <K extends keyof FormData>(k: K, v: FormData[K]) => void
}) {
  if (step === 0) return (
    <div className="space-y-5">
      <h2
        className="text-2xl font-bold text-purple-950"
        style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
      >
        Tell us about yourself
      </h2>
      <Field label="Full name"       value={data.name}  onChange={(v) => set('name', v)}  placeholder="Jane Smith"          required />
      <Field label="Email address"   type="email" value={data.email} onChange={(v) => set('email', v)} placeholder="jane@company.ca" required />
      <Field label="Phone (optional)" type="tel"  value={data.phone} onChange={(v) => set('phone', v)} placeholder="+1 (416) 000-0000" />
    </div>
  )

  if (step === 1) return (
    <div className="space-y-5">
      <h2
        className="text-2xl font-bold text-purple-950"
        style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
      >
        About your business
      </h2>
      <Field label="Company name"           value={data.company}  onChange={(v) => set('company', v)}  placeholder="Acme Corp"                  required />
      <Field label="Current website (if any)" value={data.website} onChange={(v) => set('website', v)}  placeholder="https://yoursite.ca" />
      <SelectField label="Industry" value={data.industry} options={INDUSTRIES} onChange={(v) => set('industry', v)} required />
    </div>
  )

  return (
    <div className="space-y-5">
      <h2
        className="text-2xl font-bold text-purple-950"
        style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
      >
        Your project
      </h2>
      <PillGroup
        label="Services you need"
        options={SERVICES_LIST}
        selected={data.services}
        onChange={(v) => set('services', v)}
      />
      <SelectField label="Budget range"     value={data.budget}   options={BUDGETS}    onChange={(v) => set('budget', v)}   required />
      <SelectField label="Timeline"         value={data.timeline} options={TIMELINES}  onChange={(v) => set('timeline', v)} required />
      <Textarea   label="Message (optional)" value={data.message}  onChange={(v) => set('message', v)} placeholder="Tell us anything else about your project…" />
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────────────────────
export function MultiStepForm() {
  const [step,    setStep]    = useState(0)
  const [data,    setData]    = useState<FormData>(INITIAL)
  const [done,    setDone]    = useState(false)
  const [loading, setLoading] = useState(false)
  const [dir,     setDir]     = useState(1) // +1 = forward, -1 = back

  function set<K extends keyof FormData>(key: K, value: FormData[K]) {
    setData((prev) => ({ ...prev, [key]: value }))
  }

  function next() { setDir(1); setStep((s) => s + 1) }
  function back() { setDir(-1); setStep((s) => s - 1) }

  async function submit() {
    setLoading(true)
    // TODO: wire to Supabase / email API / CRM
    await new Promise((r) => setTimeout(r, 1200))
    setDone(true)
    setLoading(false)
  }

  const canProceed = [
    data.name.trim() && data.email.trim(),
    data.company.trim() && data.industry,
    data.services.length > 0 && data.budget && data.timeline,
  ]

  const slideVariants = {
    enter:  (d: number) => ({ opacity: 0, x: d > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit:   (d: number) => ({ opacity: 0, x: d > 0 ? -60 : 60 }),
  }

  // ── Success state ──────────────────────────────────────────
  if (done) return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center text-center py-24 px-6"
    >
      <div
        className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
        style={{
          background:  'var(--lightblue)',
          boxShadow:   '0 0 0 12px rgba(189,224,254,0.22)',
        }}
      >
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="rgb(60,30,80)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
          <polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
      </div>
      <h2
        className="text-3xl font-bold text-purple-950 mb-3"
        style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
      >
        We&apos;ll be in touch!
      </h2>
      <p className="text-purple-800/62 max-w-md text-base leading-relaxed">
        Thank you, {data.name.split(' ')[0]}. Expect a reply within 1 business day.{' '}
        <span className="font-semibold text-purple-700">Prefer faster?</span>{' '}
        Tap the WhatsApp button below.
      </p>
    </motion.div>
  )

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">

      {/* ── Step indicator ──────────────────────────────── */}
      <div className="flex items-center mb-12">
        {STEPS.map((label, i) => (
          <div key={label} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300"
                style={{
                  background: i <= step ? 'var(--lavender)' : 'rgba(205,180,219,0.22)',
                  color:      i <= step ? 'rgb(30,20,40)'   : 'rgba(88,28,135,0.38)',
                  border:     i === step ? '2px solid rgba(162,210,255,0.85)' : '2px solid transparent',
                  boxShadow:  i === step ? '0 0 0 5px rgba(162,210,255,0.18)' : 'none',
                }}
              >
                {i < step ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                ) : (i + 1)}
              </div>
              <span className="text-[10px] font-semibold text-purple-700/55 uppercase tracking-wider">
                {label}
              </span>
            </div>

            {i < STEPS.length - 1 && (
              <div
                className="flex-1 h-px mx-3 mb-5 transition-all duration-500"
                style={{ background: i < step ? 'var(--lightblue)' : 'rgba(205,180,219,0.28)' }}
              />
            )}
          </div>
        ))}
      </div>

      {/* ── Form card with animated steps ──────────────── */}
      <div
        className="rounded-3xl p-8 overflow-hidden"
        style={{
          background:           'rgba(255,255,255,0.56)',
          backdropFilter:       'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          border:               '1px solid rgba(205,180,219,0.45)',
          boxShadow:            '0 10px 56px rgba(205,180,219,0.2)',
        }}
      >
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={step}
            custom={dir}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
            <StepContent step={step} data={data} set={set} />
          </motion.div>
        </AnimatePresence>

        {/* ── Navigation ──────────────────────────────── */}
        <div className="flex gap-3 mt-8 pt-6" style={{ borderTop: '1px solid rgba(205,180,219,0.28)' }}>
          {step > 0 && (
            <button
              onClick={back}
              className="rounded-2xl px-6 py-3 text-sm font-semibold text-purple-800/70 transition-all duration-200 hover:scale-[1.02]"
              style={{ background: 'rgba(205,180,219,0.22)', border: '1.5px solid rgba(205,180,219,0.38)' }}
            >
              ← Back
            </button>
          )}

          <button
            onClick={step < STEPS.length - 1 ? next : submit}
            disabled={!canProceed[step] || loading}
            className="flex-1 rounded-2xl px-6 py-3 text-sm font-bold text-purple-950 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
            style={{
              background: 'var(--cta)',
              boxShadow:  '0 4px 24px rgba(255,175,204,0.38)',
            }}
          >
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" strokeOpacity=".25"/>
                  <path d="M12 2a10 10 0 0 1 10 10" />
                </svg>
                Sending…
              </span>
            ) : step < STEPS.length - 1 ? 'Continue →' : 'Send Message'}
          </button>
        </div>
      </div>

    </div>
  )
}
