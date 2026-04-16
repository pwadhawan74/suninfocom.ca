'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

// ─────────────────────────────────────────────────────────────
// TIMELINE — edit events here
// ─────────────────────────────────────────────────────────────
const EVENTS = [
  {
    year:  '2012',
    title: 'Day One, Jalandhar',
    desc:  'Sun Infocom registered from a home office in Jalandhar, Punjab. First client: a local tailor who wanted an online catalogue.',
    color: '#CDB4DB',
    side:  'left',
  },
  {
    year:  '2014',
    title: 'First 25 Clients',
    desc:  'Word of mouth brought 25 local businesses — restaurants, doctors, retailers — all wanting websites that actually showed up on Google.',
    color: '#BDE0FE',
    side:  'right',
  },
  {
    year:  '2016',
    title: 'Hosting & Cloud Services',
    desc:  'Launched managed web hosting on Canadian servers. Clients no longer had to deal with slow, unreliable offshore hosting.',
    color: '#A2D2FF',
    side:  'left',
  },
  {
    year:  '2018',
    title: 'Toronto Office Opens',
    desc:  'Opened first Canadian office in Toronto, ON. Started serving immigration consultants, real-estate agents, and tech startups.',
    color: '#FFC8DD',
    side:  'right',
  },
  {
    year:  '2020',
    title: 'Mobile App Division',
    desc:  'COVID pushed every business online. We launched a mobile app team and shipped 12 apps in one year.',
    color: '#FFAFCC',
    side:  'left',
  },
  {
    year:  '2022',
    title: '90-Day Guarantee Launched',
    desc:  'Introduced our signature guarantee: measurable results in 90 days or we don\'t charge another dollar. Industry-first in Canada.',
    color: '#CDB4DB',
    side:  'right',
  },
  {
    year:  '2024',
    title: '200+ Clients, 4 Continents',
    desc:  'Now serving 200+ active clients across Canada, US, UK, and Australia — with a team of 12 spanning two continents.',
    color: '#A2D2FF',
    side:  'left',
  },
]

function TimelineEvent({
  event,
  index,
  inView,
}: {
  event: typeof EVENTS[0]
  index: number
  inView: boolean
}) {
  const isLeft = event.side === 'left'

  return (
    <div className="relative flex items-start md:items-center">

      {/* Desktop: alternate sides */}
      <div className="hidden md:grid md:grid-cols-2 md:gap-8 w-full">
        {/* Left slot */}
        <div className={`flex ${isLeft ? 'justify-end' : ''}`}>
          {isLeft && (
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.65, delay: index * 0.09, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xs rounded-2xl p-5"
              style={{
                background:           'rgba(255,255,255,0.45)',
                backdropFilter:       'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
                border:               `1px solid ${event.color}55`,
                boxShadow:            '0 4px 24px rgba(205,180,219,0.12)',
              }}
            >
              <span
                className="inline-block text-[11px] font-bold tracking-widest uppercase mb-2 px-2 py-0.5 rounded-full"
                style={{ background: `${event.color}40`, color: 'rgb(60,20,80)' }}
              >
                {event.year}
              </span>
              <h3 className="font-bold text-purple-950 mb-1">{event.title}</h3>
              <p className="text-sm text-purple-800/65 leading-relaxed">{event.desc}</p>
            </motion.div>
          )}
        </div>

        {/* Right slot */}
        <div className={`flex ${!isLeft ? 'justify-start' : ''}`}>
          {!isLeft && (
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.65, delay: index * 0.09, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xs rounded-2xl p-5"
              style={{
                background:           'rgba(255,255,255,0.45)',
                backdropFilter:       'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
                border:               `1px solid ${event.color}55`,
                boxShadow:            '0 4px 24px rgba(205,180,219,0.12)',
              }}
            >
              <span
                className="inline-block text-[11px] font-bold tracking-widest uppercase mb-2 px-2 py-0.5 rounded-full"
                style={{ background: `${event.color}40`, color: 'rgb(60,20,80)' }}
              >
                {event.year}
              </span>
              <h3 className="font-bold text-purple-950 mb-1">{event.title}</h3>
              <p className="text-sm text-purple-800/65 leading-relaxed">{event.desc}</p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Mobile: single column */}
      <motion.div
        className="md:hidden ml-8 rounded-2xl p-5 w-full"
        initial={{ opacity: 0, x: 24 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: index * 0.08, ease: 'easeOut' }}
        style={{
          background:           'rgba(255,255,255,0.45)',
          backdropFilter:       'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          border:               `1px solid ${event.color}55`,
        }}
      >
        <span
          className="inline-block text-[11px] font-bold tracking-widest uppercase mb-2 px-2 py-0.5 rounded-full"
          style={{ background: `${event.color}40`, color: 'rgb(60,20,80)' }}
        >
          {event.year}
        </span>
        <h3 className="font-bold text-purple-950 mb-1">{event.title}</h3>
        <p className="text-sm text-purple-800/65 leading-relaxed">{event.desc}</p>
      </motion.div>

    </div>
  )
}

export function AboutTimeline() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section ref={ref} className="py-20 px-6">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-purple-600/55 mb-3">
            Journey
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold text-purple-950"
            style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
          >
            12 years of building trust
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">

          {/* Center spine — desktop only */}
          <div
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px"
            style={{
              background: 'linear-gradient(to bottom, transparent, #CDB4DB 8%, #A2D2FF 50%, #FFC8DD 92%, transparent)',
            }}
          />

          {/* Left spine — mobile */}
          <div
            className="md:hidden absolute left-3 top-0 bottom-0 w-px"
            style={{ background: 'linear-gradient(to bottom, #CDB4DB, #A2D2FF, transparent)' }}
          />

          <div className="space-y-10 relative">
            {EVENTS.map((event, i) => (
              <div key={event.year} className="relative">

                {/* Center dot — desktop */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: i * 0.09 + 0.1 }}
                  className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full z-10"
                  style={{
                    background: event.color,
                    boxShadow:  `0 0 12px ${event.color}88, 0 0 0 3px rgba(255,255,255,0.8)`,
                  }}
                />

                {/* Left dot — mobile */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="md:hidden absolute left-3 top-5 -translate-x-1/2 w-3 h-3 rounded-full z-10"
                  style={{ background: event.color, boxShadow: `0 0 8px ${event.color}88` }}
                />

                <TimelineEvent event={event} index={i} inView={inView} />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
