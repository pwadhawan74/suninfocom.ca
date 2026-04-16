import type { Metadata } from 'next'
import { buildMeta }             from '@/lib/metadata'
import { LuminaHero }            from '@/components/hero/LuminaHero'
import { ThreeStepTeaser }       from '@/components/sections/ThreeStepTeaser'
import { RevenueCounter }        from '@/components/sections/RevenueCounter'
import { ServiceHighlights }     from '@/components/sections/ServiceHighlights'
import { WebsiteHealthChecker }  from '@/components/sections/WebsiteHealthChecker'
import { TrustSignals }          from '@/components/sections/TrustSignals'

export const metadata: Metadata = buildMeta(
  'Sun Infocom | IT Solutions That Get Results',
  'Canadian IT solutions since 2012. Websites, apps, cloud hosting with a 90-day results guarantee.',
  '/'
)

export default function HomePage() {
  return (
    <main>
      {/* ① Scroll-driven Lumina 3D hero */}
      <LuminaHero />

      {/* ② How it works */}
      <ThreeStepTeaser />

      {/* ③ Animated stats */}
      <RevenueCounter />

      {/* ④ Service highlights with 3D hover cards */}
      <ServiceHighlights />

      {/* ⑤ Interactive website health checker tool */}
      <WebsiteHealthChecker />

      {/* ⑥ Guarantee + trust badges */}
      <TrustSignals />
    </main>
  )
}
