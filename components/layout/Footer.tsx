import Link from 'next/link'

// ─────────────────────────────────────────────────────────────
// FOOTER — edit LINKS, CONTACT, SOCIAL to update content
// ─────────────────────────────────────────────────────────────

const LINKS = {
  Company: [
    { label: 'About',      href: '/about'     },
    { label: 'Results',    href: '/results'   },
    { label: 'Guarantee',  href: '/guarantee' },
    { label: 'Blog',       href: '/blog'      },
    { label: 'Careers',    href: '/careers'   },
  ],
  Services: [
    { label: 'Website Design',   href: '/services' },
    { label: 'Mobile Apps',      href: '/services' },
    { label: 'SEO',              href: '/services' },
    { label: 'Google Cloud',     href: '/services' },
    { label: 'Email Solutions',  href: '/services' },
  ],
  Legal: [
    { label: 'Privacy Policy',   href: '/privacy' },
    { label: 'Terms of Service', href: '/terms'   },
    { label: 'Sitemap',          href: '/sitemap.xml' },
  ],
}

// ← edit these to update contact details
const CONTACT = {
  email:   'hello@suninfocom.ca',
  phone:   '+1 (647) 123-4567',
  canada:  '123 Digital Ave, Toronto, ON, Canada',
  origin:  'Jalandhar, Punjab, India 🇮🇳 · Founded 2012',
  whatsapp: '16471234567',
}

const SOCIAL = [
  {
    label: 'LinkedIn',
    href:  'https://linkedin.com/company/suninfocom',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
        <rect x="2" y="9" width="4" height="12"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href:  'https://instagram.com/suninfocom',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href:  `https://wa.me/${CONTACT.whatsapp}`,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
      </svg>
    ),
  },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="relative mt-20 border-t"
      style={{ borderColor: 'rgba(205,180,219,0.35)' }}
    >
      {/* Soft gradient top-fade */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(205,180,219,0.6) 30%, rgba(162,210,255,0.6) 70%, transparent)',
        }}
      />

      {/* Main grid */}
      <div className="mx-auto max-w-7xl px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">

        {/* Brand column */}
        <div className="lg:col-span-2 space-y-5">
          <Link href="/" className="inline-flex items-center gap-1">
            <span
              className="text-2xl font-bold tracking-tight text-purple-950"
              style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }}
            >
              Sun<span className="text-pink-400">Infocom</span>
            </span>
          </Link>

          <p className="text-sm text-purple-800/62 leading-relaxed max-w-xs">
            We build simple, memorable websites that turn visitors into customers.
            Serving Canadian businesses since 2012.
          </p>

          {/* Origin badge */}
          <div
            className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-semibold text-purple-800/75"
            style={{
              background:           'rgba(255,255,255,0.45)',
              backdropFilter:       'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              border:               '1px solid rgba(205,180,219,0.35)',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-600/70">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            {CONTACT.origin}
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {SOCIAL.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-full flex items-center justify-center text-purple-700/65 transition-all duration-200 hover:scale-110 hover:text-purple-900"
                style={{ background: 'rgba(205,180,219,0.22)', border: '1px solid rgba(205,180,219,0.35)' }}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {(Object.entries(LINKS) as [string, { label: string; href: string }[]][]).map(([title, items]) => (
          <div key={title} className="space-y-4">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-purple-700/55">
              {title}
            </h4>
            <ul className="space-y-2.5">
              {items.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-purple-800/65 hover:text-purple-950 transition-colors duration-150"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Contact bar */}
      <div
        className="border-t"
        style={{ borderColor: 'rgba(205,180,219,0.25)' }}
      >
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6 text-xs text-purple-800/52">
            <a href={`mailto:${CONTACT.email}`} className="hover:text-purple-800 transition-colors">
              {CONTACT.email}
            </a>
            <a href={`tel:${CONTACT.phone.replace(/\D/g,'')}`} className="hover:text-purple-800 transition-colors">
              {CONTACT.phone}
            </a>
            <span>{CONTACT.canada}</span>
          </div>
          <p className="text-xs text-purple-700/38">
            © {year} Sun Infocom · All rights reserved
          </p>
        </div>
      </div>
    </footer>
  )
}
