'use client'
import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

// ─────────────────────────────────────────────────────────────
// FAKE CHECK RESULTS — deterministic from URL so same URL = same result
// ─────────────────────────────────────────────────────────────
type Issue = { label: string; type: 'warn' | 'fail' | 'pass' }

function generateFakeResults(url: string): { score: number; issues: Issue[] } {
  // Deterministic pseudo-random from url string
  let seed = 0
  for (let i = 0; i < url.length; i++) seed += url.charCodeAt(i)
  const rng = (n: number) => ((seed * 1103515245 + n * 12345) & 0x7fffffff) % 100

  const score = 55 + (rng(1) % 38)   // 55–92

  const POSSIBLE: Issue[] = [
    { label: 'SSL certificate active',        type: 'pass' },
    { label: 'Mobile-responsive layout',      type: score > 75 ? 'pass' : 'fail' },
    { label: 'Page speed < 3s',               type: score > 70 ? 'pass' : 'warn' },
    { label: 'Meta description present',      type: score > 68 ? 'pass' : 'fail' },
    { label: 'H1 tag optimised for SEO',      type: score > 72 ? 'pass' : 'warn' },
    { label: 'Google Analytics connected',    type: score > 80 ? 'pass' : 'warn' },
    { label: 'Images have alt text',          type: score > 78 ? 'pass' : 'fail' },
    { label: 'Sitemap.xml found',             type: score > 74 ? 'pass' : 'warn' },
    { label: 'No broken links detected',      type: score > 82 ? 'pass' : 'warn' },
    { label: 'Core Web Vitals — Good',        type: score > 85 ? 'pass' : 'fail' },
  ]

  return { score, issues: POSSIBLE }
}

const TYPE_CONFIG = {
  pass: { bg: 'rgba(162,210,255,0.18)', border: 'rgba(162,210,255,0.4)', dot: '#A2D2FF', label: '✓' },
  warn: { bg: 'rgba(255,200,221,0.18)', border: 'rgba(255,200,221,0.5)', dot: '#FFC8DD', label: '⚠' },
  fail: { bg: 'rgba(255,175,204,0.15)', border: 'rgba(255,175,204,0.4)', dot: '#FFAFCC', label: '✕' },
}

type Phase = 'idle' | 'checking' | 'done'

export function WebsiteHealthChecker() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const [url,     setUrl]     = useState('')
  const [phase,   setPhase]   = useState<Phase>('idle')
  const [results, setResults] = useState<ReturnType<typeof generateFakeResults> | null>(null)

  function handleCheck() {
    if (!url.trim() || phase === 'checking') return
    setPhase('checking')
    setResults(null)
    setTimeout(() => {
      setResults(generateFakeResults(url))
      setPhase('done')
    }, 2200)
  }

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === 'Enter') handleCheck()
  }

  const scoreColor =
    results
      ? results.score >= 80
        ? '#A2D2FF'
        : results.score >= 65
        ? '#FFC8DD'
        : '#FFAFCC'
      : '#CDB4DB'

  return (
    <section ref={ref} className="py-24 px-6">
      <div className="mx-auto max-w-2xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-10"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-purple-600/55 mb-3">
            Free Tool
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold text-purple-950 mb-3"
            style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
          >
            Quick Website Health Check
          </h2>
          <p className="text-purple-800/60 text-sm max-w-md mx-auto">
            Enter your URL and we&apos;ll scan for common SEO, speed, and technical issues in seconds.
          </p>
        </motion.div>

        {/* Input card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
          className="rounded-3xl overflow-hidden"
          style={{
            background:           'rgba(255,255,255,0.55)',
            backdropFilter:       'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
            border:               '1px solid rgba(205,180,219,0.45)',
            boxShadow:            '0 8px 48px rgba(205,180,219,0.18)',
          }}
        >
          <div className="h-0.5" style={{ background: 'linear-gradient(90deg, #BDE0FE, #CDB4DB, #FFC8DD)' }} />

          <div className="p-7">
            {/* URL input row */}
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400/60 text-sm select-none">
                  https://
                </span>
                <input
                  value={url}
                  onChange={e => setUrl(e.target.value)}
                  onKeyDown={handleKey}
                  placeholder="yoursite.com"
                  className="w-full pl-16 pr-4 py-3 rounded-2xl text-sm text-purple-950 placeholder-purple-400/50
                             outline-none focus:ring-2 transition-all duration-200"
                  style={{
                    background: 'rgba(205,180,219,0.18)',
                    border:     '1px solid rgba(205,180,219,0.4)',
                    // @ts-ignore
                    '--tw-ring-color': 'rgba(162,210,255,0.5)',
                  }}
                />
              </div>

              <motion.button
                onClick={handleCheck}
                disabled={!url.trim() || phase === 'checking'}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="rounded-2xl px-5 py-3 text-sm font-bold text-purple-950 transition-all duration-200 disabled:opacity-50 whitespace-nowrap"
                style={{
                  background: 'rgba(255,175,204,0.88)',
                  border:     '1px solid rgba(255,255,255,0.5)',
                  boxShadow:  '0 3px 18px rgba(255,175,204,0.4)',
                }}
              >
                {phase === 'checking' ? 'Scanning…' : 'Check Site'}
              </motion.button>
            </div>

            {/* Checking animation */}
            <AnimatePresence>
              {phase === 'checking' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mt-5 overflow-hidden"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1">
                      {[0,1,2].map(i => (
                        <motion.div
                          key={i}
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ background: '#CDB4DB' }}
                          animate={{ y: [0, -5, 0], opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 0.8, delay: i * 0.15, repeat: Infinity }}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-purple-700/55 font-medium">
                      Analysing {url.replace(/^https?:\/\//, '')}…
                    </span>
                  </div>
                  {/* Fake progress bar */}
                  <div
                    className="mt-3 h-1 rounded-full overflow-hidden"
                    style={{ background: 'rgba(205,180,219,0.2)' }}
                  >
                    <motion.div
                      className="h-full rounded-full"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 2.1, ease: 'easeInOut' }}
                      style={{ background: 'linear-gradient(90deg, #CDB4DB, #A2D2FF)' }}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Results */}
            <AnimatePresence>
              {phase === 'done' && results && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-5"
                >
                  {/* Score row */}
                  <div className="flex items-center gap-4 mb-5">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
                      style={{ background: `${scoreColor}30`, border: `2px solid ${scoreColor}66` }}
                    >
                      <span
                        className="text-2xl font-bold"
                        style={{
                          fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif',
                          color: 'rgb(50,20,80)',
                        }}
                      >
                        {results.score}
                      </span>
                    </div>
                    <div>
                      <p className="font-bold text-purple-950 text-sm">
                        {results.score >= 80 ? 'Good foundation' : results.score >= 65 ? 'Needs some work' : 'Significant issues found'}
                      </p>
                      <p className="text-xs text-purple-700/55 mt-0.5">
                        out of 100 · {results.issues.filter(i => i.type === 'fail').length} critical issue{results.issues.filter(i => i.type === 'fail').length !== 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>

                  {/* Issue list */}
                  <div className="space-y-2">
                    {results.issues.map(({ label, type }, i) => {
                      const cfg = TYPE_CONFIG[type]
                      return (
                        <motion.div
                          key={label}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.22, delay: i * 0.04 }}
                          className="flex items-center gap-3 rounded-xl px-3.5 py-2.5"
                          style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}
                        >
                          <div
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ background: cfg.dot }}
                          />
                          <span className="text-xs text-purple-900/80 flex-1">{label}</span>
                          <span
                            className="text-[10px] font-bold"
                            style={{ color: cfg.dot === '#A2D2FF' ? '#1a4a7a' : 'rgb(70,20,90)' }}
                          >
                            {cfg.label}
                          </span>
                        </motion.div>
                      )
                    })}
                  </div>

                  {/* CTA */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.55 }}
                    className="mt-5 text-center"
                  >
                    <p className="text-xs text-purple-700/50 mb-3">
                      Want a full audit + fix plan? We do this free on strategy calls.
                    </p>
                    <a
                      href="/contact"
                      className="inline-flex items-center gap-1.5 rounded-full px-6 py-2.5 text-xs font-bold text-purple-950 transition-all hover:scale-105"
                      style={{ background: 'rgba(205,180,219,0.4)', border: '1px solid rgba(205,180,219,0.5)' }}
                    >
                      Book Free Audit Call →
                    </a>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
