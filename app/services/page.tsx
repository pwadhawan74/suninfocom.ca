import type { Metadata } from 'next'
import { buildMeta }      from '@/lib/metadata'
import { PageHero }       from '@/components/ui/PageHero'
import { ServicesGrid }   from '@/components/services/ServicesGrid'

export const metadata: Metadata = buildMeta(
  'Services | Sun Infocom',
  'Website design, mobile apps, SEO, web hosting, Google Cloud, and email solutions. All backed by our 90-day guarantee.',
  '/services'
)

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="What We Do"
        title="Complete digital solutions"
        subtitle="One partner handles everything — design, hosting, SEO, apps, cloud. All backed by a 90-day results guarantee."
      />
      <ServicesGrid />
    </main>
  )
}
