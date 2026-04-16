'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

// ─────────────────────────────────────────────────────────────
// CONFIG — edit these to change the offer
// ─────────────────────────────────────────────────────────────
const OFFER_CODE    = 'SAVE10'      // ← promo code to show
const OFFER_PERCENT = '10%'         // ← discount text
const STORAGE_KEY   = 'si_exit_shown'
const DELAY_MS      = 8_000         // ← min time on page before popup fires (ms)
// ─────────────────────────────────────────────────────────────

export function ExitIntentPopup() {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    // Only fire once per session
    if (typeof window === 'undefined') return
    if (sessionStorage.getItem(STORAGE_KEY)) return

    let armed = false
    const armTimer = setTimeout(() => { armed = true }, DELAY_MS)

    const handleLeave = (e: MouseEvent) => {
      if (!armed) return
      if (e.clientY > 10) return   // only top-edge exits
      sessionStorage.setItem(STORAGE_KEY, '1')
      setOpen(true)
    }

    document.addEventListener('mouseleave', handleLeave)
    return () => {
      clearTimeout(armTimer)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  function copyCode() {
    navigator.clipboard.writeText(OFFER_CODE).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  function dismiss() { setOpen(false) }

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{   opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[800]"
            style={{ background: 'rgba(30,10,50,0.45)', backdropFilter: 'blur(6px)' }}
            onClick={dismiss}
          />

          {/* Panel */}
          <motion.div
            key="panel"
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1,   y: 0  }}
            exit={{   opacity: 0, scale: 0.92, y: 16  }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-4 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 top-1/2 -translate-y-1/2
                       z-[801] md:w-[480px] rounded-3xl overflow-hidden"
            style={{
              background:           'rgba(255,255,255,0.9)',
              backdropFilter:       'blur(28px)',
              WebkitBackdropFilter: 'blur(28px)',
              border:               '1.5px solid rgba(205,180,219,0.55)',
              boxShadow:            '0 24px 80px rgba(205,180,219,0.35), 0 0 0 1px rgba(255,255,255,0.5)',
            }}
          >
            {/* Top glow strip */}
            <div
              className="h-1"
              style={{ background: 'linear-gradient(90deg, #BDE0FE, #CDB4DB, #FFC8DD)' }}
            />

            <div className="p-8 md:p-10 text-center">
              {/* Lumina mini orb visual */}
              <div className="relative w-16 h-16 mx-auto mb-6">
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: 'radial-gradient(circle, rgba(162,210,255,0.4) 0%, transparent 70%)',
                    animation:  'pulse 2.5s ease-in-out infinite',
                  }}
                />
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{
                    background: 'radial-gradient(circle, #CDB4DB, #BDE0FE)',
                    boxShadow:  '0 0 0 8px rgba(205,180,219,0.18), 0 0 30px rgba(162,210,255,0.35)',
                  }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgb(80,30,110)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
              </div>

              {/* Eyebrow */}
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-purple-600/60 mb-2">
                Wait — before you go
              </p>

              {/* Headline */}
              <h2
                className="text-2xl md:text-3xl font-bold text-purple-950 mb-3 leading-tight"
                style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
              >
                Get {OFFER_PERCENT} off your first project
              </h2>

              <p className="text-sm text-purple-800/60 mb-8 leading-relaxed">
                Use this code at checkout for {OFFER_PERCENT} off any website, app, or SEO package.
                Valid for new clients only.
              </p>

              {/* Code block */}
              <button
                onClick={copyCode}
                className="mx-auto mb-6 flex items-center gap-3 rounded-2xl px-6 py-3 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  background: 'rgba(205,180,219,0.28)',
                  border:     '2px dashed rgba(162,210,255,0.6)',
                }}
              >
                <span className="text-xl font-bold font-mono tracking-widest text-purple-950">
                  {OFFER_CODE}
                </span>
                <span
                  className="text-xs font-semibold px-2 py-1 rounded-lg transition-colors duration-200"
                  style={{
                    background: copied ? 'rgba(162,210,255,0.5)' : 'rgba(255,175,204,0.5)',
                    color:      'rgb(60,20,80)',
                  }}
                >
                  {copied ? '✓ Copied!' : 'Tap to copy'}
                </span>
              </button>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/contact"
                  onClick={dismiss}
                  className="flex-1 rounded-2xl px-6 py-3 text-sm font-bold text-purple-950 text-center transition-all duration-200 hover:scale-[1.02] active:scale-[0.97]"
                  style={{
                    background: 'rgba(255,175,204,0.88)',
                    border:     '1px solid rgba(255,255,255,0.5)',
                    boxShadow:  '0 4px 24px rgba(255,175,204,0.4)',
                  }}
                >
                  Claim my {OFFER_PERCENT} off →
                </Link>
                <button
                  onClick={dismiss}
                  className="flex-1 rounded-2xl px-6 py-3 text-sm font-medium text-purple-700/65 transition-all duration-200 hover:text-purple-800"
                  style={{
                    background: 'rgba(205,180,219,0.18)',
                    border:     '1px solid rgba(205,180,219,0.3)',
                  }}
                >
                  No thanks
                </button>
              </div>

              <p className="mt-5 text-[10px] text-purple-600/40">
                No spam · No pressure · Unsubscribe anytime
              </p>
            </div>
          </motion.div>
        </>
      )}
      <style>{`@keyframes pulse { 0%,100%{transform:scale(1);opacity:.4} 50%{transform:scale(1.5);opacity:.15} }`}</style>
    </AnimatePresence>
  )
}
