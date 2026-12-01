/** Public base URL of the site: Netlify's `URL`, then `PUBLIC_URL`, then the local dev server. */
export const getPublicURL = () =>
  process.env.URL || process.env.PUBLIC_URL || `http://localhost:${process.env.PORT ?? 3000}`
