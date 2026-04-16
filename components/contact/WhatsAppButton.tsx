'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ─────────────────────────────────────────────────────────────
// EDIT THESE to configure the WhatsApp chatbot
// ─────────────────────────────────────────────────────────────
const WHATSAPP_NUMBER = '16471234567'  // ← replace with real number (no +, no spaces)
const BUSINESS_NAME  = 'Sun Infocom'
const RESPONSE_TIME  = 'Typically replies in minutes'

const QUICK_QA = [
  {
    q: 'What is your 90-day guarantee?',
    a: 'We guarantee your website reaches Google page 1 in 90 days — or we keep working for free until it does.',
  },
  {
    q: 'How much does a website cost?',
    a: 'Enter your access code on the Pricing page for a custom quote tailored to your business.',
  },
  {
    q: 'Do you work with small businesses?',
    a: "Absolutely. Most of our clients are Canadian small businesses. No project is too small.",
  },
  {
    q: 'How long does a website take?',
    a: 'Typically 2–4 weeks from discovery call to launch, depending on complexity.',
  },
  {
    q: 'Do I own my website?',
    a: 'Yes — 100%. You own all code, content, and the domain. No lock-in.',
  },
]
// ─────────────────────────────────────────────────────────────

interface ChatMessage {
  type: 'bot' | 'user'
  text: string
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3 rounded-2xl rounded-bl-sm max-w-[80px]"
      style={{ background: 'rgba(205,180,219,0.3)' }}>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-purple-400"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 0.6, delay: i * 0.15, repeat: Infinity }}
        />
      ))}
    </div>
  )
}

export function WhatsAppButton() {
  const [open,    setOpen]    = useState(false)
  const [msgs,    setMsgs]    = useState<ChatMessage[]>([])
  const [typing,  setTyping]  = useState(false)
  const [openQ,   setOpenQ]   = useState<number | null>(null)
  const [badge,   setBadge]   = useState(true)   // notification badge

  // Greeting message on first open
  useEffect(() => {
    if (open && msgs.length === 0) {
      setTyping(true)
      const t = setTimeout(() => {
        setTyping(false)
        setMsgs([{
          type: 'bot',
          text: `Hi! 👋 I'm the ${BUSINESS_NAME} AI assistant. Ask me anything or tap a question below.`,
        }])
      }, 1100)
      return () => clearTimeout(t)
    }
  }, [open, msgs.length])

  function handleQuestion(q: string, a: string) {
    setOpenQ(null)
    setBadge(false)

    setMsgs((prev) => [...prev, { type: 'user', text: q }])
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMsgs((prev) => [...prev, { type: 'bot', text: a }])
    }, 900)
  }

  return (
    <>
      {/* ── Chat panel ────────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0,  scale: 1   }}
            exit={{   opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 right-4 md:right-6 z-50 w-[340px] rounded-3xl overflow-hidden shadow-2xl"
            style={{
              background:           'rgba(255,255,255,0.94)',
              backdropFilter:       'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              border:               '1px solid rgba(205,180,219,0.5)',
              boxShadow:            '0 16px 64px rgba(205,180,219,0.35)',
            }}
          >
            {/* Header */}
            <div
              className="px-5 py-4 flex items-center gap-3"
              style={{ background: 'var(--lavender)' }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-purple-950 flex-shrink-0"
                style={{ background: 'rgba(255,255,255,0.6)', boxShadow: '0 0 0 3px rgba(255,255,255,0.4)' }}
              >
                SI
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-purple-950">{BUSINESS_NAME}</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  <p className="text-xs text-purple-800/65">{RESPONSE_TIME}</p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-purple-700/60 hover:text-purple-900 transition-colors p-1 rounded-full hover:bg-white/40"
                aria-label="Close chat"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6"  y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div className="px-4 py-4 space-y-3 max-h-56 overflow-y-auto">
              <AnimatePresence>
                {msgs.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className="px-4 py-2.5 rounded-2xl text-sm leading-relaxed max-w-[88%]"
                      style={{
                        background: msg.type === 'bot'
                          ? 'rgba(205,180,219,0.28)'
                          : 'rgba(162,210,255,0.45)',
                        borderRadius: msg.type === 'bot'
                          ? '16px 16px 16px 4px'
                          : '16px 16px 4px 16px',
                        color: 'rgb(40,20,55)',
                      }}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {typing && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <TypingIndicator />
                </motion.div>
              )}
            </div>

            {/* Quick questions */}
            <div className="px-4 pb-4 space-y-1.5">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-purple-600/50 mb-2">
                Quick answers
              </p>
              {QUICK_QA.map(({ q, a }, i) => (
                <button
                  key={i}
                  onClick={() => handleQuestion(q, a)}
                  className="w-full text-left px-4 py-2.5 rounded-xl text-xs font-medium text-purple-900 transition-all duration-150 hover:scale-[1.01]"
                  style={{ background: 'rgba(205,180,219,0.2)', border: '1px solid rgba(205,180,219,0.32)' }}
                >
                  {q}
                </button>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <div className="px-4 pb-4">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20${encodeURIComponent(BUSINESS_NAME)}!%20I%20have%20a%20question.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl text-sm font-bold text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                style={{ background: '#25D366', boxShadow: '0 4px 20px rgba(37,211,102,0.3)' }}
              >
                <WhatsAppIcon />
                Continue on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Floating trigger button ─────────────────── */}
      <button
        onClick={() => { setOpen(!open); setBadge(false) }}
        className="fixed bottom-5 right-4 md:right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 hover:scale-110 active:scale-95"
        style={{ background: '#25D366', boxShadow: '0 6px 28px rgba(37,211,102,0.42)' }}
        aria-label={open ? 'Close chat' : 'Chat on WhatsApp'}
      >
        {/* Pulse ring */}
        <span
          className="absolute inset-0 rounded-full animate-ping"
          style={{ background: 'rgba(37,211,102,0.28)' }}
          aria-hidden="true"
        />

        {/* Badge */}
        <AnimatePresence>
          {badge && !open && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-pink-400 border-2 border-white text-[9px] text-white font-bold flex items-center justify-center"
            >
              1
            </motion.span>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {open ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0,   opacity: 1 }}
              exit={{   rotate:  90, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                <line x1="18" y1="6" x2="6"  y2="18"/>
                <line x1="6"  y1="6" x2="18" y2="18"/>
              </svg>
            </motion.span>
          ) : (
            <motion.span
              key="wa"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0,  opacity: 1 }}
              exit={{   rotate: -90, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <WhatsAppIcon size={28} />
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </>
  )
}

// ─────────────────────────────────────────────────────────────
// WhatsApp SVG icon (official path)
// ─────────────────────────────────────────────────────────────
function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="white">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
    </svg>
  )
}
