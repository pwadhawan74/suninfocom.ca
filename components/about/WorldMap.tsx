'use client'
import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

// ─────────────────────────────────────────────────────────────
// PRESENCE DOTS — edit to add/remove cities
// Coordinates: [x%, y%] on the 2:1 dot-grid map
// ─────────────────────────────────────────────────────────────
const CITIES = [
  { name: 'Toronto, CA',  flag: '🇨🇦', x: 21,   y: 34,  color: '#CDB4DB', clients: '120+' },
  { name: 'New York, US', flag: '🇺🇸', x: 23.5, y: 39,  color: '#BDE0FE', clients: '30+'  },
  { name: 'London, UK',   flag: '🇬🇧', x: 47.5, y: 28,  color: '#A2D2FF', clients: '25+'  },
  { name: 'Sydney, AU',   flag: '🇦🇺', x: 83,   y: 72,  color: '#FFC8DD', clients: '15+'  },
  { name: 'Jalandhar',    flag: '🇮🇳', x: 65,   y: 38,  color: '#FFAFCC', clients: 'Origin' },
]

function CityDot({ city, index }: { city: typeof CITIES[0]; index: number }) {
  const [hover, setHover] = useState(false)

  return (
    <motion.div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${city.x}%`, top: `${city.y}%` }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.3 + index * 0.12, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Pulse rings */}
      {[1, 2, 3].map((ring) => (
        <motion.div
          key={ring}
          className="absolute rounded-full"
          style={{
            inset: `-${ring * 8}px`,
            border: `1px solid ${city.color}`,
            opacity: 0,
          }}
          animate={{ scale: [1, 1.8], opacity: [0.5, 0] }}
          transition={{
            duration:   2,
            delay:      ring * 0.5 + index * 0.3,
            repeat:     Infinity,
            ease:       'easeOut',
          }}
        />
      ))}

      {/* Dot */}
      <motion.div
        className="relative z-10 w-4 h-4 rounded-full cursor-pointer"
        style={{
          background: city.color,
          boxShadow:  `0 0 14px ${city.color}, 0 0 28px ${city.color}66`,
        }}
        whileHover={{ scale: 1.5 }}
        transition={{ duration: 0.18 }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      />

      {/* Tooltip */}
      <AnimatePresence>
        {hover && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1    }}
            exit={{   opacity: 0, y: 4, scale: 0.95  }}
            transition={{ duration: 0.18 }}
            className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap rounded-xl px-3 py-2"
            style={{
              background:           'rgba(255,255,255,0.92)',
              backdropFilter:       'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border:               `1px solid ${city.color}88`,
              boxShadow:            '0 4px 20px rgba(205,180,219,0.3)',
            }}
          >
            <p className="text-xs font-bold text-purple-950">
              {city.flag} {city.name}
            </p>
            <p className="text-[10px] text-purple-700/60 text-center">{city.clients} clients</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function WorldMap() {
  const ref   = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-20 px-6">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-12"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-purple-600/55 mb-3">
            Global Reach
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold text-purple-950"
            style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
          >
            Clients across 4 continents
          </h2>
          <p className="mt-3 text-purple-800/60 text-base max-w-md mx-auto">
            From a small desk in Jalandhar to a global digital studio. We serve clients wherever growth is needed.
          </p>
        </motion.div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
          className="relative w-full rounded-3xl overflow-hidden"
          style={{
            aspectRatio:          '2 / 1',
            background:           'rgba(255,255,255,0.38)',
            backdropFilter:       'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border:               '1px solid rgba(205,180,219,0.4)',
            boxShadow:            '0 8px 48px rgba(205,180,219,0.18)',
          }}
        >
          {/* Dot-matrix world map background */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: 'radial-gradient(rgba(100,50,150,0.22) 1.2px, transparent 1.2px)',
              backgroundSize:  '16px 16px',
            }}
          />

          {/* Continental glow blobs */}
          <div className="absolute rounded-full opacity-25 blur-2xl"
            style={{ left: '8%', top: '15%', width: '25%', height: '50%', background: 'rgba(189,224,254,0.5)' }} />
          <div className="absolute rounded-full opacity-20 blur-2xl"
            style={{ left: '43%', top: '10%', width: '14%', height: '35%', background: 'rgba(205,180,219,0.5)' }} />
          <div className="absolute rounded-full opacity-20 blur-2xl"
            style={{ left: '57%', top: '10%', width: '30%', height: '50%', background: 'rgba(162,210,255,0.4)' }} />
          <div className="absolute rounded-full opacity-15 blur-2xl"
            style={{ left: '44%', top: '38%', width: '14%', height: '42%', background: 'rgba(255,200,221,0.4)' }} />
          <div className="absolute rounded-full opacity-20 blur-2xl"
            style={{ left: '76%', top: '55%', width: '16%', height: '28%', background: 'rgba(255,175,204,0.4)' }} />
          <div className="absolute rounded-full opacity-15 blur-2xl"
            style={{ left: '20%', top: '50%', width: '12%', height: '36%', background: 'rgba(205,180,219,0.35)' }} />

          {/* Connection lines */}
          <svg
            className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
            viewBox="0 0 1000 500"
            preserveAspectRatio="none"
          >
            <path d="M650 190 Q 400 50, 210 170" fill="none" stroke="#CDB4DB" strokeWidth="1" strokeDasharray="4 4" />
            <path d="M650 190 Q 560 80, 475 140" fill="none" stroke="#A2D2FF" strokeWidth="1" strokeDasharray="4 4" />
            <path d="M650 190 Q 750 380, 830 360" fill="none" stroke="#FFC8DD" strokeWidth="1" strokeDasharray="4 4" />
            <path d="M210 170 Q 218 185, 235 195" fill="none" stroke="#BDE0FE" strokeWidth="1" strokeDasharray="3 4" />
          </svg>

          {/* City dots */}
          {CITIES.map((city, i) => (
            <CityDot key={city.name} city={city} index={i} />
          ))}
        </motion.div>

        {/* City pills */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {CITIES.map(({ name, flag, color, clients }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 + i * 0.07, duration: 0.5, ease: 'easeOut' }}
              className="flex items-center gap-2 rounded-full px-4 py-2"
              style={{
                background: `${color}28`,
                border:     `1px solid ${color}55`,
              }}
            >
              <span className="text-base">{flag}</span>
              <span className="text-xs font-semibold text-purple-900">{name}</span>
              <span
                className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                style={{ background: `${color}44`, color: 'rgb(50,20,70)' }}
              >
                {clients}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
