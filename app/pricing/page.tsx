import type { Metadata } from 'next'
import { buildMeta } from '@/lib/metadata'
import { PageHero }      from '@/components/ui/PageHero'
import { ROICalculator } from '@/components/pricing/ROICalculator'

export const metadata: Metadata = buildMeta(
  'Pricing & ROI Calculator',
  'See exactly what Sun Infocom can generate for your business. Enter your numbers, get your custom investment range. Access code required for full pricing.',
  '/pricing'
)

export default function PricingPage() {
  return (
    <main>
      <PageHero
        eyebrow="Transparent Pricing"
        title="What's your growth worth?"
        subtitle="Enter your numbers. See your potential. No public pricing — your business is unique."
      />
      <ROICalculator />
    </main>
  )
}
