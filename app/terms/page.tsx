import { PageHero } from '@/components/ui/PageHero'

export default function TermsPage() {
  return (
    <main>
      <PageHero eyebrow="Legal" title="Terms of Service" />
      <div className="mx-auto max-w-3xl px-6 py-16 text-purple-900/75 text-sm leading-relaxed space-y-4">
        <p><strong>Last updated:</strong> April 2026</p>
        <p>By using suninfocom.ca you agree to these terms. Sun Infocom reserves the right to modify services and pricing with reasonable notice.</p>
        <h2 className="font-bold text-purple-950 text-lg mt-6">Guarantee Terms</h2>
        <p>The 90-day Google page-1 guarantee applies to websites launched under an active Sun Infocom contract. Results depend on industry competitiveness and client cooperation with content requests.</p>
        <h2 className="font-bold text-purple-950 text-lg mt-6">Payments</h2>
        <p>All prices are in Canadian dollars (CAD) unless otherwise stated. Invoices are due within 14 days of issue.</p>
        <h2 className="font-bold text-purple-950 text-lg mt-6">Contact</h2>
        <p>Questions? Email <a href="mailto:legal@suninfocom.ca" className="text-purple-600 underline">legal@suninfocom.ca</a></p>
      </div>
    </main>
  )
}
