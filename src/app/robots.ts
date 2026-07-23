import type { MetadataRoute } from 'next'

import { getSiteUrl } from '@/lib/seo/metadata'

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl()
  if (process.env.NEXT_PUBLIC_SITE_INDEXING === 'disabled') return { rules: { userAgent: '*', disallow: '/' } }
  return { rules: { userAgent: '*', allow: '/', disallow: ['/admin/', '/cms-api/', '/api/', '/preview/'] }, sitemap: new URL('/sitemap.xml', siteUrl).toString(), host: siteUrl.origin }
}
