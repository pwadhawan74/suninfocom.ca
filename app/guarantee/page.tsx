import type { Metadata } from 'next'
import { buildMeta }           from '@/lib/metadata'
import { PageHero }            from '@/components/ui/PageHero'
import { GuaranteeTimeline }   from '@/components/guarantee/GuaranteeTimeline'

export const metadata: Metadata = buildMeta(
  'Our 90-Day Guarantee',
  'We guarantee measurable results in 90 days. Google indexing can take up to 3 months. We won\'t take further payments until your website is on the first page of Google.',
  '/guarantee'
)

export default function GuaranteePage() {
  return (
    <main>
      <PageHero
        eyebrow="Zero Risk"
        title="Our 90-Day Guarantee"
        subtitle="We put our money where our mouth is. Results or we keep working — free."
      />
      <GuaranteeTimeline />
    </main>
  )
}
