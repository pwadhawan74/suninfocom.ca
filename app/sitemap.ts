import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://suninfocom.ca'
  const pages = [
    { url: '/',          priority: 1.0, changeFrequency: 'weekly'  },
    { url: '/about',     priority: 0.8, changeFrequency: 'monthly' },
    { url: '/services',  priority: 0.9, changeFrequency: 'monthly' },
    { url: '/pricing',   priority: 0.9, changeFrequency: 'weekly'  },
    { url: '/guarantee', priority: 0.8, changeFrequency: 'monthly' },
    { url: '/results',   priority: 0.8, changeFrequency: 'weekly'  },
    { url: '/contact',   priority: 0.9, changeFrequency: 'monthly' },
    { url: '/faq',       priority: 0.7, changeFrequency: 'monthly' },
    { url: '/blog',      priority: 0.7, changeFrequency: 'daily'   },
    { url: '/careers',   priority: 0.6, changeFrequency: 'weekly'  },
    { url: '/privacy',   priority: 0.3, changeFrequency: 'yearly'  },
    { url: '/terms',     priority: 0.3, changeFrequency: 'yearly'  },
  ] as const

  return pages.map(({ url, priority, changeFrequency }) => ({
    url: `${base}${url}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }))
}
