function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    // A trailing slash would give links such as "//sitemap.xml".
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  // Vercel sets this to the production domain, without the protocol.
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const siteUrl = getSiteUrl();
