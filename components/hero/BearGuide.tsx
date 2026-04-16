'use client'
import Image from 'next/image'
import {
  motion,
  useTransform,
  AnimatePresence,
  MotionValue,
} from 'framer-motion'
import { useState } from 'react'

// ─────────────────────────────────────────────────────────────
// SCROLL PHASES — messages + positions relative to viewport
// Each phase maps scroll progress range → what the bear says
// ─────────────────────────────────────────────────────────────
const PHASES = [
  {
    range: [0, 0.18] as [number, number],
    msg: 'Hi! I\'m Sunny 🐾\nLet\'s explore together!',
    // bottom-right corner
    x: '72vw',
    y: '60vh',
  },
  {
    range: [0.18, 0.42] as [number, number],
    msg: 'Click the glowing orb\nto see our services ✦',
    // center-right
    x: '68vw',
    y: '45vh',
  },
  {
    range: [0.42, 0.68] as [number, number],
    msg: 'We build websites that\nturn visitors into clients 🌟',
    // center
    x: '62vw',
    y: '52vh',
  },
  {
    range: [0.68, 1] as [number, number],
    msg: 'Ready to grow?\nGet your free call ↑',
    // bottom-left drift
    x: '5vw',
    y: '65vh',
  },
]

function getPhase(progress: number) {
  for (let i = PHASES.length - 1; i >= 0; i--) {
    if (progress >= PHASES[i].range[0]) return i
  }
  return 0
}

// ─────────────────────────────────────────────────────────────
// SPARKLE TRAIL — small dots that follow the bear
// ─────────────────────────────────────────────────────────────
const TRAIL_DOTS = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  size: 6 - i * 0.7,
  delay: i * 0.08,
  color: ['#55D6C2', '#F49097', '#DFB2F4', '#F5E960', '#FFC8DD', '#A2D2FF'][i],
}))

function SparkleTrail({ phaseIdx }: { phaseIdx: number }) {
  return (
    <div className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-1 items-end">
      {TRAIL_DOTS.map(({ id, size, delay, color }) => (
        <motion.div
          key={id}
          animate={{
            opacity: [0.9, 0.2, 0.8, 0.1],
            y: [0, -8, -4, -12],
            scale: [1, 0.6, 0.9, 0.4],
          }}
          transition={{
            duration: 1.8,
            delay: delay + phaseIdx * 0.05,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            width: size,
            height: size,
            borderRadius: '50%',
            background: color,
            boxShadow: `0 0 6px ${color}`,
          }}
        />
      ))}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// SPEECH BUBBLE
// ─────────────────────────────────────────────────────────────
function SpeechBubble({ msg }: { msg: string }) {
  const lines = msg.split('\n')
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85, y: 6 }}
      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
      className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 pointer-events-none"
      style={{ minWidth: 160, maxWidth: 200 }}
    >
      <div
        style={{
          background: 'rgba(255,255,255,0.82)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.6)',
          borderRadius: 16,
          padding: '10px 14px',
          boxShadow:
            '0 8px 32px rgba(205,180,219,0.35), 0 2px 0 rgba(255,255,255,0.5) inset',
          textAlign: 'center',
        }}
      >
        {lines.map((line, i) => (
          <p
            key={i}
            style={{
              margin: 0,
              fontSize: 11.5,
              fontWeight: 600,
              lineHeight: 1.5,
              color: 'rgb(60,30,80)',
              fontFamily: 'Inter, system-ui, sans-serif',
              whiteSpace: 'nowrap',
            }}
          >
            {line}
          </p>
        ))}
        {/* Tail */}
        <div
          style={{
            position: 'absolute',
            bottom: -7,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 0,
            height: 0,
            borderLeft: '7px solid transparent',
            borderRight: '7px solid transparent',
            borderTop: '8px solid rgba(255,255,255,0.82)',
            filter: 'drop-shadow(0 2px 2px rgba(205,180,219,0.2))',
          }}
        />
      </div>
    </motion.div>
  )
}

// ─────────────────────────────────────────────────────────────
// BEAR GUIDE
// ─────────────────────────────────────────────────────────────
interface BearGuideProps {
  scrollYProgress: MotionValue<number>
}

export function BearGuide({ scrollYProgress }: BearGuideProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [phaseIdx, setPhaseIdx] = useState(0)

  // Track scroll progress to update phase
  scrollYProgress.on('change', (v) => {
    setPhaseIdx(getPhase(v))
  })

  const currentPhase = PHASES[phaseIdx]

  // Opacity: visible only while hero scroll section is active (0–1 progress)
  const bearOpacity = useTransform(scrollYProgress, [0, 0.04, 0.92, 1], [0, 1, 1, 0])

  // Scale: enters small, grows to full
  const bearScale = useTransform(scrollYProgress, [0, 0.06], [0.6, 1])

  const bearSize = 132

  return (
    <motion.div
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 50,
        opacity: bearOpacity,
      }}
      aria-hidden="true"
    >
      {/* Bear container — positioned absolutely within the fixed layer */}
      <motion.div
        animate={{
          left: currentPhase.x,
          top: currentPhase.y,
        }}
        transition={{
          duration: 1.4,
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{
          position: 'absolute',
          scale: bearScale,
          pointerEvents: 'auto',
          cursor: 'pointer',
        }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
      >
        {/* Glow under the bear */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            bottom: -12,
            left: '50%',
            transform: 'translateX(-50%)',
            width: bearSize * 0.9,
            height: 24,
            borderRadius: '50%',
            background:
              'radial-gradient(ellipse, rgba(85,214,194,0.55) 0%, rgba(244,144,151,0.3) 50%, transparent 80%)',
            filter: 'blur(6px)',
            pointerEvents: 'none',
          }}
        />

        {/* Bear bobbing + hover */}
        <motion.div
          animate={{
            y: isHovered ? [0, -6, 0] : [0, -10, 0],
            rotate: isHovered ? [-3, 3, -3, 0] : 0,
            scale: isHovered ? 1.12 : 1,
          }}
          transition={
            isHovered
              ? { duration: 0.5, ease: 'easeInOut' }
              : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
          }
          style={{ position: 'relative' }}
        >
          {/* Speech bubble */}
          <AnimatePresence mode="wait">
            <SpeechBubble key={phaseIdx} msg={currentPhase.msg} />
          </AnimatePresence>

          {/* Bear image */}
          <Image
            src="/bear.png"
            alt="Sunny the bear guide"
            width={bearSize}
            height={Math.round(bearSize * 1.2)}
            unoptimized
            priority={false}
            style={{
              filter: 'drop-shadow(0 12px 24px rgba(85,214,194,0.4)) drop-shadow(0 4px 8px rgba(244,144,151,0.3))',
              display: 'block',
            }}
          />

          {/* Sparkle trail */}
          <SparkleTrail phaseIdx={phaseIdx} />
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
