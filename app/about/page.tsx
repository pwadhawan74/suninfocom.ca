import type { Metadata } from 'next'
import { buildMeta }      from '@/lib/metadata'
import { AboutHero }      from '@/components/about/AboutHero'
import { FounderStory }   from '@/components/about/FounderStory'
import { AboutTimeline }  from '@/components/about/AboutTimeline'
import { TeamGrid }       from '@/components/about/TeamGrid'
import { WorldMap }       from '@/components/about/WorldMap'

export const metadata: Metadata = buildMeta(
  'About Sun Infocom | Our Story Since 2012',
  'Sun Infocom was founded in Jalandhar in 2012. Learn about our founder, team, and the journey to becoming a global Canadian IT studio.',
  '/about'
)

export default function AboutPage() {
  return (
    <main className="relative overflow-hidden">
      {/* Ambient background — fixed, behind everything */}
      <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden>
        <div
          className="absolute top-10 -right-20 w-[500px] h-[500px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #CDB4DB 0%, transparent 70%)', filter: 'blur(70px)' }}
        />
        <div
          className="absolute bottom-40 -left-10 w-[400px] h-[400px] rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #A2D2FF 0%, transparent 70%)', filter: 'blur(60px)' }}
        />
      </div>

      <AboutHero />
      <FounderStory />
      <AboutTimeline />
      <TeamGrid />
      <WorldMap />
    </main>
  )
}
