import type { MetadataRoute } from 'next'
import { getPublicURL } from '../lib/url'
import { getBlogPosts } from '../api/blog'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getPublicURL()
  const blogPosts = await getBlogPosts({ pagination: false })

  return [
    { url: siteUrl },
    { url: `${siteUrl}/blog` },
    ...blogPosts.docs.map((bp) => ({ url: `${siteUrl}/blog/${bp.slug}` })),
  ]
}
