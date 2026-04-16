'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

// ─────────────────────────────────────────────────────────────
// TEAM — edit to add/remove members
// ─────────────────────────────────────────────────────────────
const TEAM = [
  {
    name:    'Sunny Sharma',
    role:    'Founder & CEO',
    bio:     'Visionary behind Sun Infocom. 12+ years turning business goals into digital reality.',
    color:   '#CDB4DB',
    emoji:   '✦',
    location: 'Toronto, CA 🇨🇦',
  },
  {
    name:    'Priya Mehta',
    role:    'Lead Developer',
    bio:     'Full-stack architect who\'s shipped 80+ production sites. React, Next.js, cloud infra expert.',
    color:   '#BDE0FE',
    emoji:   '⬡',
    location: 'Jalandhar, IN 🇮🇳',
  },
  {
    name:    'Marcus Chen',
    role:    'SEO Strategist',
    bio:     'Organic growth specialist. Has ranked 50+ businesses on page 1 of Google within 90 days.',
    color:   '#A2D2FF',
    emoji:   '◎',
    location: 'Toronto, CA 🇨🇦',
  },
  {
    name:    'Anika Patel',
    role:    'UI/UX Designer',
    bio:     'Crafts interfaces that convert. Obsessed with the details that make users say "wow".',
    color:   '#FFC8DD',
    emoji:   '◈',
    location: 'Jalandhar, IN 🇮🇳',
  },
  {
    name:    'James OʼBrien',
    role:    'Cloud Engineer',
    bio:     'Google Cloud certified. Manages hosting infrastructure for 100+ active client deployments.',
    color:   '#FFAFCC',
    emoji:   '◉',
    location: 'Toronto, CA 🇨🇦',
  },
  {
    name:    'Divya Kaur',
    role:    'Client Success',
    bio:     'Your go-to throughout every project. Keeps timelines tight and clients delighted.',
    color:   '#CDB4DB',
    emoji:   '✿',
    location: 'Jalandhar, IN 🇮🇳',
  },
]

export function TeamGrid() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section ref={ref} className="py-20 px-6">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-14"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-purple-600/55 mb-3">
            The Team
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold text-purple-950"
            style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
          >
            The humans behind the pixels
          </h2>
          <p className="mt-3 text-purple-800/60 text-base max-w-md mx-auto">
            Small enough to care. Experienced enough to deliver.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM.map(({ name, role, bio, color, emoji, location }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4, transition: { duration: 0.22 } }}
              className="group relative rounded-3xl p-7 cursor-default overflow-hidden"
              style={{
                background:           'rgba(255,255,255,0.42)',
                backdropFilter:       'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border:               `1px solid ${color}55`,
                boxShadow:            '0 4px 32px rgba(205,180,219,0.12)',
              }}
            >
              {/* Corner glow on hover */}
              <div
                className="absolute -top-6 -right-6 w-20 h-20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ background: `radial-gradient(circle, ${color}55 0%, transparent 70%)` }}
              />

              {/* Avatar */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5"
                style={{
                  background: `${color}40`,
                  border:     `1px solid ${color}66`,
                  boxShadow:  `0 0 16px ${color}44`,
                }}
              >
                {emoji}
              </div>

              <h3 className="text-base font-bold text-purple-950 mb-0.5">{name}</h3>
              <p
                className="text-xs font-semibold mb-1"
                style={{ color: `${color.replace('#', 'rgb(')}` }}
              >
                {role}
              </p>
              <p className="text-[10px] text-purple-600/45 mb-3 font-medium">{location}</p>
              <p className="text-sm text-purple-800/65 leading-relaxed">{bio}</p>
            </motion.div>
          ))}
        </div>

        {/* Hiring CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-purple-800/55 mb-4">
            Passionate about helping businesses grow? We&apos;re always looking for great people.
          </p>
          <a
            href="/careers"
            className="inline-flex items-center gap-2 text-sm font-bold text-purple-900 underline underline-offset-4 hover:text-purple-950 transition-colors"
          >
            View open roles →
          </a>
        </motion.div>

      </div>
    </section>
  )
}
