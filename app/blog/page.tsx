import { PageHero } from '@/components/ui/PageHero'

export default function BlogPage() {
  return (
    <main>
      <PageHero eyebrow="Insights" title="The Sun Infocom Blog" subtitle="Tips, guides, and insights for Canadian businesses." />
      <div className="mx-auto max-w-3xl px-6 py-16 text-purple-900/70 text-base">
        <p className="font-semibold text-purple-950">Blog articles coming soon.</p>
      </div>
    </main>
  )
}
