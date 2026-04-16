import { PageHero } from '@/components/ui/PageHero'

export default function PrivacyPage() {
  return (
    <main>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <div className="mx-auto max-w-3xl px-6 py-16 prose prose-purple text-purple-900/75 text-sm leading-relaxed space-y-4">
        <p><strong>Last updated:</strong> April 2026</p>
        <p>Sun Infocom (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) respects your privacy. This policy explains what information we collect and how we use it.</p>
        <h2 className="font-bold text-purple-950 text-lg mt-6">Information We Collect</h2>
        <p>We collect information you provide directly (name, email, phone, company details) through our contact forms and strategy call bookings.</p>
        <h2 className="font-bold text-purple-950 text-lg mt-6">How We Use It</h2>
        <p>To respond to inquiries, deliver services, and improve our website. We never sell your data.</p>
        <h2 className="font-bold text-purple-950 text-lg mt-6">Contact</h2>
        <p>Questions? Email <a href="mailto:privacy@suninfocom.ca" className="text-purple-600 underline">privacy@suninfocom.ca</a></p>
      </div>
    </main>
  )
}
