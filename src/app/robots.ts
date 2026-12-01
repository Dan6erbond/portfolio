import type { MetadataRoute } from 'next'

const siteUrl = process.env.URL || process.env.NEXT_PUBLIC_PAYLOAD_URL || 'http://localhost:3000'

// Every URL with a query string (blog tag/page/search filters, RSC requests) is rendered by the
// server function and is never cached, and the cumulative tag filters produce endless unique URLs.
// Keep crawlers on the static pages; posts are discoverable through the sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/*?', '/admin', '/preview/'] }],
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
