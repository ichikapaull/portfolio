import type { MetadataRoute } from 'next'

import { getEnabledLocales } from '@/config/site'
import { projects } from '@/content/projects'
import { visiblePosts } from '@/content/posts'
import { getSiteUrl } from '@/lib/seo/metadata'

const routes = ['', '/projects', '/services', '/writing', '/about', '/resume', '/now', '/uses', '/stackon', '/contact', '/privacy', '/comment-policy']

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl()
  return getEnabledLocales().flatMap((locale) => [
    ...routes.map((route) => ({ url: new URL(`/${locale}${route}`, siteUrl).toString(), changeFrequency: route === '/now' ? 'weekly' as const : 'monthly' as const, priority: route === '' ? 1 : route === '/projects' || route === '/writing' ? .8 : .6 })),
    ...projects.map((project) => ({ url: new URL(`/${locale}/projects/${project.slug}`, siteUrl).toString(), changeFrequency: 'monthly' as const, priority: project.slug === 'mentora' ? .9 : .7 })),
    ...visiblePosts.filter((post) => post.status === 'published').map((post) => ({ url: new URL(`/${locale}/writing/${post.slug}`, siteUrl).toString(), lastModified: post.updatedAt ?? post.publishedAt, changeFrequency: 'monthly' as const, priority: .7 })),
  ])
}
