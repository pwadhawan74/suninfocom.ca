'use client'
import { useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from 'framer-motion'

const HeroCanvas = dynamic(() => import('./HeroCanvas'), { ssr: false })

// Tagline words for staggered reveal
const TAGLINE_WORDS = [
  'We', 'build', 'simple,', 'memorable', 'websites',
  'that', 'turn', 'visitors', 'into', 'customers.',
]

// Floating trust chips
const TRUST_CHIPS = [
  { icon: '⚡', text: '90-day guarantee', color: '#55D6C2', delay: 1.6 },
  { icon: '🏆', text: '500+ clients',      color: '#F49097', delay: 1.9 },
  { icon: '🌐', text: 'Canadian owned',    color: '#DFB2F4', delay: 2.1 },
]

const EASE = [0.16, 1, 0.3, 1] as const

// ─────────────────────────────────────────────────────────────
// FLOATING GRADIENT ORB BLOB
// ─────────────────────────────────────────────────────────────
function GradientBlob({
  color, size, style, delay, xKeys, yKeys,
}: {
  color: string
  size: number
  style?: React.CSSProperties
  delay: number
  xKeys: number[]
  yKeys: number[]
}) {
  return (
    <motion.div
      aria-hidden="true"
      animate={{ x: xKeys, y: yKeys }}
      transition={{
        duration: 22 + delay * 4,
        repeat: Infinity,
        repeatType: 'mirror',
        ease: 'easeInOut',
        delay,
      }}
      style={{
        position: 'absolute',
        width:  size,
        height: size,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        filter: 'blur(80px)',
        opacity: 0.55,
        pointerEvents: 'none',
        ...style,
      }}
    />
  )
}

// ─────────────────────────────────────────────────────────────
// LUMINA HERO
// ─────────────────────────────────────────────────────────────
export function LuminaHero() {
  const containerRef  = useRef<HTMLDivElement>(null)
  const scrollRef     = useRef<number>(0)
  const velocityRef   = useRef<number>(0)
  const prevScrollRef = useRef<number>(0)

  // ── Scroll tracking ─────────────────────────────────────────
  const { scrollYProgress } = useScroll({
    target:  containerRef,
    offset: ['start start', 'end start'],
  })

  useMotionValueEvent(scrollYProgress, 'change', v => {
    const delta         = Math.abs(v - prevScrollRef.current)
    velocityRef.current = Math.min(delta * 140, 1.2)
    scrollRef.current   = v
    prevScrollRef.current = v
  })

  // ── Scroll-driven text transforms ───────────────────────────
  const overlayY       = useTransform(scrollYProgress, [0, 0.38], [0, -72])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.32], [1, 0])
  const progressScaleY = scrollYProgress

  return (
    <section ref={containerRef} className="relative h-[220vh]">

      {/* ── Sticky viewport ────────────────────────────────── */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">

        {/* ── Base background gradient ─────────────────────── */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(ellipse 120% 120% at 50% 38%, #F2F5FF 0%, #DFB2F4 28%, #BDE0FE 58%, #55D6C2 100%)',
          }}
        />

        {/* ── Animated gradient blobs ──────────────────────── */}
        <div aria-hidden="true" className="absolute inset-0 z-[1] overflow-hidden">
          <GradientBlob color="#F49097" size={520}
            style={{ top: '-10%', left: '-8%' }} delay={0}
            xKeys={[0, 60, -30, 0]} yKeys={[0, 40, 80, 0]} />
          <GradientBlob color="#55D6C2" size={480}
            style={{ bottom: '-8%', right: '-6%' }} delay={2}
            xKeys={[0, -50, 20, 0]} yKeys={[0, -30, -70, 0]} />
          <GradientBlob color="#F5E960" size={340}
            style={{ top: '10%', left: '45%', opacity: 0.28 }} delay={4}
            xKeys={[0, 40, -20, 0]} yKeys={[0, 30, 60, 0]} />
          <GradientBlob color="#DFB2F4" size={400}
            style={{ bottom: '5%', left: '30%' }} delay={3}
            xKeys={[0, -40, 30, 0]} yKeys={[0, -20, -50, 0]} />
        </div>

        {/* ── Three.js canvas (bear + stars) ───────────────── */}
        <div className="absolute inset-0 z-10">
          <HeroCanvas scrollRef={scrollRef} velocityRef={velocityRef} />
        </div>

        {/* ── Text + CTA overlay ───────────────────────────── */}
        <motion.div
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6 pointer-events-none select-none"
          style={{ y: overlayY, opacity: overlayOpacity }}
        >
          {/* Glassmorphism card backdrop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 1.0, ease: EASE }}
            style={{
              background:           'rgba(255,255,255,0.10)',
              backdropFilter:       'blur(28px)',
              WebkitBackdropFilter: 'blur(28px)',
              border:               '1px solid rgba(255,255,255,0.22)',
              borderRadius:         32,
              padding:              '44px 48px 36px',
              boxShadow:
                '0 8px 80px rgba(85,214,194,0.12), 0 2px 0 rgba(255,255,255,0.18) inset, 0 0 0 1px rgba(245,233,96,0.06)',
              position: 'relative',
              display:  'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            {/* Floating trust chips */}
            {TRUST_CHIPS.map(({ icon, text, color, delay }, i) => {
              const positions: React.CSSProperties[] = [
                { top: -18, left: -12 },
                { top: -18, right: -12 },
                { bottom: -18, left: '50%', transform: 'translateX(-50%)' },
              ]
              return (
                <motion.div
                  key={text}
                  initial={{ opacity: 0, y: 12, scale: 0.85 }}
                  animate={{ opacity: 1, y: [0, -4, 0], scale: 1 }}
                  transition={{
                    opacity: { delay, duration: 0.6 },
                    y: { delay, duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
                    scale: { delay, duration: 0.6 },
                  }}
                  style={{
                    position:             'absolute',
                    ...positions[i],
                    background:           'rgba(255,255,255,0.82)',
                    backdropFilter:       'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    border:               `1px solid ${color}55`,
                    borderRadius:         20,
                    padding:              '5px 12px',
                    fontSize:             10.5,
                    fontWeight:           700,
                    color:                'rgb(40,20,60)',
                    whiteSpace:           'nowrap',
                    boxShadow:            `0 4px 20px ${color}30`,
                    pointerEvents:        'none',
                    fontFamily:           'Inter, system-ui, sans-serif',
                    display:              'flex',
                    gap:                  5,
                    alignItems:           'center',
                    zIndex:               1,
                  }}
                >
                  <span>{icon}</span>
                  {text}
                </motion.div>
              )
            })}

            {/* Eye-brow label */}
            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.95, ease: EASE }}
              style={{
                marginBottom:  12,
                fontSize:      11,
                fontWeight:    700,
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                color:         'rgba(85,214,194,0.9)',
                fontFamily:    'Inter, system-ui, sans-serif',
              }}
            >
              Canadian IT Solutions · Est. 2012
            </motion.p>

            {/* Gradient headline */}
            <motion.h1
              initial={{ opacity: 0, y: 44 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.48, duration: 1.1, ease: EASE }}
              style={{
                fontSize:             'clamp(2.9rem, 8.5vw, 7.5rem)',
                fontWeight:           800,
                letterSpacing:        '-0.02em',
                lineHeight:           1.05,
                fontFamily:           'var(--font-playfair), "Playfair Display", Georgia, serif',
                background:           'linear-gradient(135deg, #DFB2F4 0%, #F49097 40%, #55D6C2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor:  'transparent',
                backgroundClip:       'text',
                margin:               0,
              }}
            >
              Sun Infocom
            </motion.h1>

            {/* Tagline — word-by-word stagger */}
            <motion.p
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.055, delayChildren: 0.72 } },
              }}
              style={{
                marginTop:  16,
                fontSize:   'clamp(1rem, 2.6vw, 1.65rem)',
                fontWeight: 500,
                color:      'rgba(60,20,80,0.72)',
                maxWidth:   '36rem',
                lineHeight: 1.45,
                fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif',
              }}
            >
              {TAGLINE_WORDS.map((word, i) => (
                <motion.span
                  key={i}
                  variants={{
                    hidden:  { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
                  }}
                  style={{ display: 'inline-block', marginRight: '0.3em' }}
                >
                  {word}
                </motion.span>
              ))}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.02, duration: 0.9, ease: EASE }}
              style={{
                marginTop:      32,
                display:        'flex',
                flexWrap:       'wrap',
                gap:            16,
                justifyContent: 'center',
                pointerEvents:  'auto',
              }}
            >
              {/* Primary CTA — Calendly booking */}
              <motion.div
                whileHover={{ scale: 1.06, boxShadow: '0 0 50px rgba(244,144,151,0.65), 0 0 20px rgba(85,214,194,0.45)' }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.22 }}
                style={{ borderRadius: 9999 }}
              >
                <a
                  href="https://calendly.com/khushi-suninfocom/new-meeting"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display:              'block',
                    borderRadius:         9999,
                    padding:              '14px 36px',
                    fontSize:             14,
                    fontWeight:           700,
                    color:                'rgb(30,10,50)',
                    background:           'linear-gradient(135deg, rgba(244,144,151,0.90) 0%, rgba(85,214,194,0.82) 100%)',
                    backdropFilter:       'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    border:               '1px solid rgba(255,255,255,0.50)',
                    boxShadow:            '0 6px 40px rgba(244,144,151,0.40), inset 0 1px 0 rgba(255,255,255,0.45)',
                    textDecoration:       'none',
                    fontFamily:           'Inter, system-ui, sans-serif',
                    letterSpacing:        '0.01em',
                  }}
                >
                  Book My Free Strategy Call
                </a>
              </motion.div>

              {/* Secondary CTA */}
              <motion.div
                whileHover={{ scale: 1.06, boxShadow: '0 0 40px rgba(85,214,194,0.40)' }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.22 }}
                style={{ borderRadius: 9999 }}
              >
                <Link
                  href="/results"
                  style={{
                    display:              'block',
                    borderRadius:         9999,
                    padding:              '14px 36px',
                    fontSize:             14,
                    fontWeight:           700,
                    color:                'rgba(50,10,80,0.85)',
                    background:           'rgba(255,255,255,0.26)',
                    backdropFilter:       'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    border:               '1px solid rgba(255,255,255,0.42)',
                    boxShadow:            '0 4px 30px rgba(85,214,194,0.18), inset 0 1px 0 rgba(255,255,255,0.28)',
                    textDecoration:       'none',
                    fontFamily:           'Inter, system-ui, sans-serif',
                    letterSpacing:        '0.01em',
                  }}
                >
                  See Real Results →
                </Link>
              </motion.div>
            </motion.div>

            {/* Guarantee micro-copy */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.35, duration: 0.8 }}
              style={{
                marginTop:     16,
                fontSize:      11,
                color:         'rgba(85,214,194,0.65)',
                fontWeight:    600,
                letterSpacing: '0.04em',
                fontFamily:    'Inter, system-ui, sans-serif',
              }}
            >
              90-day results guarantee · No upfront risk
            </motion.p>
          </motion.div>
        </motion.div>

        {/* ── Scroll indicator — paw rhythm dots ──────────── */}
        <div
          aria-hidden="true"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 pointer-events-none"
        >
          <span style={{
            fontSize: 9.5, letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'rgba(85,214,194,0.5)', fontWeight: 600,
            fontFamily: 'Inter, system-ui, sans-serif',
          }}>
            Scroll
          </span>
          <div className="flex flex-col items-center gap-[3px]">
            {[0, 1, 2].map(i => (
              <motion.div
                key={i}
                animate={{ opacity: [0.2, 1, 0.2], y: [0, 4, 0] }}
                transition={{ duration: 1.6, delay: i * 0.2, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  width:     i === 1 ? 7 : 5,
                  height:    i === 1 ? 7 : 5,
                  borderRadius: '50%',
                  background: i === 0 ? '#F49097' : i === 1 ? '#DFB2F4' : '#55D6C2',
                  boxShadow: `0 0 6px ${i === 0 ? '#F49097' : i === 1 ? '#DFB2F4' : '#55D6C2'}`,
                }}
              />
            ))}
          </div>
        </div>

        {/* ── Scroll progress glow bar (left edge) ────────── */}
        <div className="fixed left-0 top-0 bottom-0 w-[3px] z-40 pointer-events-none">
          <motion.div
            className="w-full origin-top rounded-full"
            style={{
              height:     '100%',
              scaleY:     progressScaleY,
              background: 'linear-gradient(to bottom, #F49097, #DFB2F4, #55D6C2, #F5E960)',
              boxShadow:  '2px 0 16px rgba(85,214,194,0.6)',
            }}
          />
        </div>

      </div>
    </section>
  )
}
