'use client'
import { useRef } from 'react'
import dynamic from 'next/dynamic'
import { motion, useInView } from 'framer-motion'

const MiniOrbCanvas = dynamic(() => import('./MiniOrbCanvas'), { ssr: false })

interface PageHeroProps {
  eyebrow?: string
  title: string
  subtitle?: string
  /** Override bottom padding. Defaults to pb-20 */
  compact?: boolean
}

export function PageHero({ eyebrow, title, subtitle, compact }: PageHeroProps) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <section
      ref={ref}
      className={`relative flex flex-col items-center justify-center text-center pt-32 ${compact ? 'pb-12' : 'pb-20'} px-6 overflow-hidden`}
      style={{ minHeight: compact ? '340px' : '420px' }}
    >
      {/* Gradient background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 90% at 50% 0%, rgba(189,224,254,0.6) 0%, rgba(205,180,219,0.85) 60%, rgba(255,200,221,0.4) 100%)',
        }}
      />

      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 z-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',
          backgroundSize: '180px',
        }}
      />

      {/* Floating mini orbs */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={inView ? { opacity: 0.75, scale: 1 } : {}}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="absolute right-[5%] top-[8%] w-52 h-52 md:w-72 md:h-72 z-10 pointer-events-none"
      >
        <MiniOrbCanvas />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={inView ? { opacity: 0.42, scale: 1 } : {}}
        transition={{ duration: 1.4, delay: 0.1, ease: 'easeOut' }}
        className="absolute left-[3%] bottom-[5%] w-28 h-28 md:w-36 md:h-36 z-10 pointer-events-none"
        style={{ transform: 'scaleX(-1)' }}
      >
        <MiniOrbCanvas />
      </motion.div>

      {/* Text content */}
      <div className="relative z-20 max-w-3xl">
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-purple-700/65"
          >
            {eyebrow}
          </motion.p>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.07, ease: [0.16, 1, 0.3, 1] }}
          className="font-bold text-purple-950 leading-tight"
          style={{
            fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif',
            fontSize: 'clamp(2.2rem, 6vw, 4.2rem)',
          }}
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.16, ease: 'easeOut' }}
            className="mt-4 text-base md:text-lg text-purple-800/65 max-w-xl mx-auto font-medium"
          >
            {subtitle}
          </motion.p>
        )}
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-20 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(248,244,255,0.6))' }}
      />
    </section>
  )
}
