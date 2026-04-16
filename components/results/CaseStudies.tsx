'use client'
import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

// ─────────────────────────────────────────────────────────────
// CASE STUDIES — edit to add/remove studies
// All names are deliberately anonymous (client privacy)
// ─────────────────────────────────────────────────────────────
const STUDIES = [
  {
    id:       1,
    industry: 'Restaurant',
    type:     'SEO',
    location: 'Toronto, ON',
    headline: 'Page 1 Google in 67 days',
    before:   'Page 4 ranking, 180 monthly visitors',
    after:    'Position 2 for "best Indian restaurant Toronto", 2,800 monthly visitors',
    stat:     '15×',
    statLabel: 'Traffic Increase',
    color:    '#CDB4DB',
    days:     67,
  },
  {
    id:       2,
    industry: 'Real Estate',
    type:     'Website',
    location: 'Mississauga, ON',
    headline: 'New site, 3× more leads in 30 days',
    before:   'Outdated site, 2–3 leads/month',
    after:    'Modern glassmorphic site, 9–11 leads/month',
    stat:     '3×',
    statLabel: 'Lead Volume',
    color:    '#BDE0FE',
    days:     30,
  },
  {
    id:       3,
    industry: 'E-commerce',
    type:     'Website',
    location: 'Vancouver, BC',
    headline: '$0 to $18K/mo in online revenue',
    before:   'No online store, 100% in-person sales',
    after:    'Shopify-integrated site, $18K monthly online revenue',
    stat:     '$18K',
    statLabel: 'Monthly Revenue',
    color:    '#A2D2FF',
    days:     84,
  },
  {
    id:       4,
    industry: 'Healthcare',
    type:     'Mobile App',
    location: 'Calgary, AB',
    headline: 'Appointment bookings up 240%',
    before:   'Phone-only booking, 40% no-show rate',
    after:    'Custom patient app, 8% no-show rate, 240% more bookings',
    stat:     '240%',
    statLabel: 'More Bookings',
    color:    '#FFC8DD',
    days:     90,
  },
  {
    id:       5,
    industry: 'Law Firm',
    type:     'SEO',
    location: 'Toronto, ON',
    headline: '4 first-page rankings in 78 days',
    before:   'No Google presence, relying entirely on referrals',
    after:    'Ranking for 4 high-intent legal keywords, 12 new consultation requests/mo',
    stat:     '12',
    statLabel: 'New Clients/Mo',
    color:    '#FFAFCC',
    days:     78,
  },
  {
    id:       6,
    industry: 'E-commerce',
    type:     'SEO',
    location: 'Brampton, ON',
    headline: 'Organic traffic from 300 to 4,200/mo',
    before:   '300 monthly visitors, 100% paid ad dependent',
    after:    '4,200 organic visitors, $0 ad spend to maintain',
    stat:     '14×',
    statLabel: 'Organic Growth',
    color:    '#CDB4DB',
    days:     88,
  },
  {
    id:       7,
    industry: 'Restaurant',
    type:     'Website',
    location: 'Ottawa, ON',
    headline: 'Online orders launched, $6K first month',
    before:   'No delivery capability, Uber Eats only',
    after:    'Direct online ordering on website, $6K month 1, 32% margin improvement',
    stat:     '$6K',
    statLabel: 'Month 1 Revenue',
    color:    '#BDE0FE',
    days:     45,
  },
  {
    id:       8,
    industry: 'Healthcare',
    type:     'Website',
    location: 'Toronto, ON',
    headline: 'Patient trust signals tripled inquiries',
    before:   '5 new patient inquiries/month from web',
    after:    '18 new patient inquiries/month, 60% contact-to-appointment rate',
    stat:     '3.6×',
    statLabel: 'More Inquiries',
    color:    '#A2D2FF',
    days:     55,
  },
  {
    id:       9,
    industry: 'Real Estate',
    type:     'Mobile App',
    location: 'Toronto, ON',
    headline: 'Custom property search app with 800+ users',
    before:   'Generic listing platform, losing clients to competitors with apps',
    after:    'Branded iOS + Android app, 800 downloads in 60 days, 4.8★ rating',
    stat:     '800',
    statLabel: 'App Downloads',
    color:    '#FFC8DD',
    days:     60,
  },
]

const INDUSTRIES = ['All', 'Restaurant', 'Real Estate', 'E-commerce', 'Healthcare', 'Law Firm']
const TYPES      = ['All', 'SEO', 'Website', 'Mobile App']

function StatBadge({ value, label, color }: { value: string; label: string; color: string }) {
  return (
    <div
      className="flex flex-col items-center justify-center rounded-2xl px-4 py-3 min-w-[80px]"
      style={{ background: `${color}28`, border: `1px solid ${color}55` }}
    >
      <span
        className="text-xl font-bold text-purple-950"
        style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
      >
        {value}
      </span>
      <span className="text-[10px] text-purple-700/60 font-semibold uppercase tracking-wide text-center mt-0.5">
        {label}
      </span>
    </div>
  )
}

function CaseCard({ study }: { study: typeof STUDIES[0] }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.div
      layout
      onClick={() => setExpanded(!expanded)}
      className="cursor-pointer rounded-3xl overflow-hidden"
      style={{
        background:           'rgba(255,255,255,0.42)',
        backdropFilter:       'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border:               `1px solid ${study.color}50`,
        boxShadow:            '0 4px 32px rgba(205,180,219,0.1)',
      }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
    >
      {/* Color strip */}
      <div className="h-1" style={{ background: study.color }} />

      <div className="p-6">
        {/* Top row */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex-1">
            <div className="flex flex-wrap gap-2 mb-3">
              <span
                className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full"
                style={{ background: `${study.color}35`, color: 'rgb(60,20,80)' }}
              >
                {study.industry}
              </span>
              <span
                className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full"
                style={{ background: 'rgba(205,180,219,0.2)', color: 'rgb(80,30,100)' }}
              >
                {study.type}
              </span>
              <span className="text-[10px] text-purple-600/45 font-medium self-center">
                📍 {study.location}
              </span>
            </div>
            <h3
              className="text-base font-bold text-purple-950 leading-snug"
              style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
            >
              {study.headline}
            </h3>
          </div>
          <StatBadge value={study.stat} label={study.statLabel} color={study.color} />
        </div>

        {/* Days badge */}
        <div className="flex items-center gap-2 text-xs text-purple-700/50 mb-4">
          <div
            className="w-2 h-2 rounded-full"
            style={{ background: study.color }}
          />
          Results in {study.days} days
        </div>

        {/* Expand arrow */}
        <div className="flex items-center gap-1 text-xs text-purple-600/45 font-medium">
          <motion.span
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            ▾
          </motion.span>
          {expanded ? 'Less detail' : 'See before/after'}
        </div>

        {/* Expanded content */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="overflow-hidden"
            >
              <div className="mt-4 space-y-3">
                <div
                  className="rounded-xl p-3"
                  style={{ background: 'rgba(255,200,221,0.15)', border: '1px solid rgba(255,200,221,0.3)' }}
                >
                  <p className="text-[10px] font-bold uppercase tracking-wide text-purple-600/50 mb-1">Before</p>
                  <p className="text-sm text-purple-800/70">{study.before}</p>
                </div>
                <div
                  className="rounded-xl p-3"
                  style={{ background: 'rgba(162,210,255,0.15)', border: '1px solid rgba(162,210,255,0.3)' }}
                >
                  <p className="text-[10px] font-bold uppercase tracking-wide text-purple-600/50 mb-1">After</p>
                  <p className="text-sm text-purple-800/70">{study.after}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export function CaseStudies() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const [industry, setIndustry] = useState('All')
  const [type, setType]         = useState('All')

  const filtered = STUDIES.filter(s =>
    (industry === 'All' || s.industry === industry) &&
    (type === 'All' || s.type === type)
  )

  return (
    <section ref={ref} className="py-20 px-6">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-12"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-purple-600/55 mb-3">
            Case Studies
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold text-purple-950"
            style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
          >
            Real results. Real businesses.
          </h2>
          <p className="mt-3 text-purple-800/60 text-base max-w-md mx-auto">
            Client names kept confidential by request. Results verified and on file.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
          className="flex flex-wrap gap-3 justify-center mb-8"
        >
          {/* Industry filter */}
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-[10px] font-bold uppercase tracking-widest text-purple-600/45">Industry:</span>
            {INDUSTRIES.map(ind => (
              <button
                key={ind}
                onClick={() => setIndustry(ind)}
                className="text-xs font-semibold px-3 py-1.5 rounded-full transition-all duration-200"
                style={{
                  background: industry === ind ? '#CDB4DB' : 'rgba(205,180,219,0.18)',
                  border:     `1px solid ${industry === ind ? '#CDB4DB' : 'rgba(205,180,219,0.3)'}`,
                  color:      industry === ind ? 'rgb(40,10,60)' : 'rgba(60,20,80,0.65)',
                }}
              >
                {ind}
              </button>
            ))}
          </div>

          <div className="w-px h-6 bg-purple-200/40 hidden sm:block self-center" />

          {/* Type filter */}
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-[10px] font-bold uppercase tracking-widest text-purple-600/45">Result type:</span>
            {TYPES.map(t => (
              <button
                key={t}
                onClick={() => setType(t)}
                className="text-xs font-semibold px-3 py-1.5 rounded-full transition-all duration-200"
                style={{
                  background: type === t ? '#A2D2FF' : 'rgba(162,210,255,0.18)',
                  border:     `1px solid ${type === t ? '#A2D2FF' : 'rgba(162,210,255,0.3)'}`,
                  color:      type === t ? 'rgb(20,40,80)' : 'rgba(30,50,90,0.65)',
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Count */}
        <p className="text-center text-xs text-purple-600/40 mb-8">
          Showing {filtered.length} of {STUDIES.length} case studies
        </p>

        {/* Cards grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((study, i) => (
              <motion.div
                key={study.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
              >
                <CaseCard study={study} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-purple-700/40">
            <p className="text-4xl mb-3">✦</p>
            <p className="text-sm font-medium">No case studies match those filters yet.</p>
            <button
              onClick={() => { setIndustry('All'); setType('All') }}
              className="mt-4 text-xs text-purple-600 underline underline-offset-2"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
          className="text-center mt-14"
        >
          <p className="text-sm text-purple-800/55 mb-5">
            Want results like these for your business?
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold text-purple-950 transition-all duration-200 hover:scale-[1.04] hover:-translate-y-0.5"
            style={{
              background: 'rgba(255,175,204,0.88)',
              border:     '1px solid rgba(255,255,255,0.5)',
              boxShadow:  '0 4px 24px rgba(255,175,204,0.4)',
            }}
          >
            Get my free strategy call →
          </a>
        </motion.div>

      </div>
    </section>
  )
}
