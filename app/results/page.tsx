import type { Metadata } from 'next'
import { buildMeta }      from '@/lib/metadata'
import { ResultsHero }    from '@/components/results/ResultsHero'
import { CaseStudies }    from '@/components/results/CaseStudies'

export const metadata: Metadata = buildMeta(
  'Results | Sun Infocom Case Studies',
  'Anonymous case studies from real Canadian businesses. SEO rankings, website launches, mobile apps — verifiable results.',
  '/results'
)

export default function ResultsPage() {
  return (
    <main className="relative overflow-hidden">
      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden>
        <div
          className="absolute top-0 left-1/4 w-[600px] h-[400px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(ellipse, #CDB4DB 0%, transparent 70%)', filter: 'blur(70px)' }}
        />
        <div
          className="absolute bottom-40 right-10 w-[400px] h-[400px] rounded-full opacity-12"
          style={{ background: 'radial-gradient(circle, #A2D2FF 0%, transparent 70%)', filter: 'blur(60px)' }}
        />
      </div>
      <ResultsHero />
      <CaseStudies />
    </main>
  )
}
