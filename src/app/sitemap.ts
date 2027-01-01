import type { MetadataRoute } from 'next'
import { getIndustries, siteUrl } from '@/lib/payload'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const industries = await getIndustries()
  const pages = ['', '/how-it-works', '/solutions', '/solutions/real-estate', '/industries', '/assessment', '/about', '/book', '/privacy', '/terms']
  return [
    ...pages.map((p) => ({ url: `${siteUrl}${p}`, changeFrequency: 'monthly' as const, priority: p === '' ? 1 : 0.7 })),
    ...industries.map((i) => ({ url: `${siteUrl}/industries/${i.slug}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
  ]
}
