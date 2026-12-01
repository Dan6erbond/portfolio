import type { MetadataRoute } from 'next'
import { getPublicURL } from '../lib/url'

// Every URL with a query string (blog tag/page/search filters, RSC requests) is rendered by the
// server function and is never cached, and the cumulative tag filters produce endless unique URLs.
// Keep crawlers on the static pages; posts are discoverable through the sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/*?', '/admin', '/preview/'] }],
    sitemap: `${getPublicURL()}/sitemap.xml`,
  }
}
