'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const MILESTONES = [
  { year: '2012', text: 'Started from a small desk in Jalandhar, Punjab. First client: a local tailor shop that needed a website.' },
  { year: '2015', text: 'Expanded to web hosting and domain services. Crossed 50 active clients.' },
  { year: '2018', text: 'Opened Canadian operations in Toronto. First enterprise cloud migration project.' },
  { year: '2021', text: 'Launched mobile app division. Team grew to 12 specialists across two continents.' },
  { year: '2024', text: 'Serving 200+ clients across Canada, US, UK, and Australia with a 90-day results guarantee.' },
]

export function FounderStory() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section ref={ref} className="py-24 px-6 overflow-hidden">
      <div className="mx-auto max-w-6xl">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — founder visual */}
          <motion.div
            initial={{ opacity: 0, x: -48 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Avatar card */}
            <div
              className="relative rounded-3xl overflow-hidden p-8 flex flex-col items-center text-center"
              style={{
                background:           'rgba(255,255,255,0.42)',
                backdropFilter:       'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border:               '1px solid rgba(205,180,219,0.5)',
                boxShadow:            '0 12px 60px rgba(205,180,219,0.22)',
              }}
            >
              {/* Avatar placeholder orb */}
              <div
                className="w-28 h-28 rounded-full mb-6 flex items-center justify-center text-4xl"
                style={{
                  background: 'radial-gradient(circle at 35% 35%, #BDE0FE, #CDB4DB, #FFAFCC)',
                  boxShadow:  '0 0 0 6px rgba(205,180,219,0.2), 0 0 40px rgba(162,210,255,0.4)',
                }}
              >
                ✦
              </div>

              <h3
                className="text-xl font-bold text-purple-950 mb-1"
                style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
              >
                Sunny Sharma
              </h3>
              <p className="text-sm text-purple-700/60 mb-1 font-medium">Founder & CEO</p>
              <p className="text-xs text-purple-600/45 tracking-wide">Jalandhar → Toronto · Since 2012</p>

              {/* Quote */}
              <blockquote
                className="mt-6 text-sm text-purple-800/70 italic leading-relaxed max-w-xs"
                style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
              >
                "I started Sun Infocom because I believed every small business deserves the same digital presence as a Fortune 500 — without the Fortune 500 price tag."
              </blockquote>

              {/* Soft glow orbs */}
              <div
                className="absolute -top-8 -right-8 w-32 h-32 rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(162,210,255,0.35) 0%, transparent 70%)' }}
              />
              <div
                className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(255,200,221,0.3) 0%, transparent 70%)' }}
              />
            </div>

            {/* Stats row */}
            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                { value: '200+', label: 'Clients' },
                { value: '12+',  label: 'Years' },
                { value: '4',    label: 'Continents' },
              ].map(({ value, label }) => (
                <div
                  key={label}
                  className="rounded-2xl p-4 text-center"
                  style={{
                    background: 'rgba(205,180,219,0.2)',
                    border:     '1px solid rgba(205,180,219,0.35)',
                  }}
                >
                  <p
                    className="text-2xl font-bold text-purple-950"
                    style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
                  >
                    {value}
                  </p>
                  <p className="text-[11px] text-purple-700/55 font-semibold uppercase tracking-wide mt-0.5">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — story text + milestone list */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-purple-600/55 mb-3">
                Our Story
              </p>
              <h2
                className="text-3xl md:text-4xl font-bold text-purple-950 leading-tight mb-5"
                style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
              >
                From one desk in Jalandhar to clients on four continents
              </h2>
              <p className="text-purple-800/65 leading-relaxed">
                In 2012, Sunny Sharma sat at a small desk in Jalandhar, Punjab with a big idea —
                that technology should be the great equaliser for small businesses. No big budgets. No gatekeeping.
                Just clean, effective digital solutions that actually work.
              </p>
              <p className="text-purple-800/65 leading-relaxed mt-4">
                Sun Infocom grew from a one-person studio into a full-service digital agency spanning two continents.
                Today we build for Canadian businesses from our Toronto office, with a technical team that
                brings the dedication and craftsmanship of Jalandhar to every project.
              </p>
            </motion.div>

            {/* Timeline dots */}
            <div className="relative pl-6">
              {/* Vertical line */}
              <div
                className="absolute left-0 top-2 bottom-2 w-px"
                style={{ background: 'linear-gradient(to bottom, #CDB4DB, #A2D2FF, transparent)' }}
              />

              {MILESTONES.map(({ year, text }, i) => (
                <motion.div
                  key={year}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.1, ease: 'easeOut' }}
                  className="relative mb-6 last:mb-0"
                >
                  {/* Dot */}
                  <div
                    className="absolute -left-[25px] top-1 w-3 h-3 rounded-full"
                    style={{
                      background: i === MILESTONES.length - 1 ? '#FFAFCC' : '#CDB4DB',
                      boxShadow:  `0 0 8px ${i === MILESTONES.length - 1 ? '#FFAFCC' : '#CDB4DB'}88`,
                    }}
                  />
                  <span
                    className="text-xs font-bold text-purple-600/60 uppercase tracking-widest"
                  >
                    {year}
                  </span>
                  <p className="text-sm text-purple-800/70 leading-relaxed mt-0.5">{text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
