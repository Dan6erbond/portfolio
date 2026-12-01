import type { MetadataRoute } from 'next'
import { getBlogPosts } from '../api/blog'

const siteUrl = process.env.URL || process.env.NEXT_PUBLIC_PAYLOAD_URL || 'http://localhost:3000'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogPosts = await getBlogPosts({ pagination: false })

  return [
    { url: siteUrl },
    { url: `${siteUrl}/blog` },
    ...blogPosts.docs.map((bp) => ({ url: `${siteUrl}/blog/${bp.slug}` })),
  ]
}
