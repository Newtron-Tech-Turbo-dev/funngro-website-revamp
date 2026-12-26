import { loadEnv } from 'vite';

export const DEFAULT_SITE_URL = 'https://funngro-revamp.vercel.app';

export function normalizeSiteUrl(value) {
  return (value || DEFAULT_SITE_URL).trim().replace(/\/+$/, '');
}

/**
 * Resolves VITE_SITE_URL the same way for Vite (dev/build), the prerender
 * step and the static SEO verification script. Real environment variables
 * take priority over .env files.
 */
export function resolveSiteUrl(mode = 'production', root = process.cwd()) {
  const env = loadEnv(mode, root, '');
  return normalizeSiteUrl(env.VITE_SITE_URL || process.env.VITE_SITE_URL || DEFAULT_SITE_URL);
}

export function today() {
  return new Date().toISOString().slice(0, 10);
}

export function renderRobots(siteUrl) {
  const base = normalizeSiteUrl(siteUrl);
  return `User-agent: *
Allow: /

Sitemap: ${base}/sitemap.xml
`;
}

export function renderSitemap(siteUrl, lastmod = today()) {
  const base = normalizeSiteUrl(siteUrl);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${base}/</loc>
    <lastmod>${lastmod}</lastmod>
  </url>
  <url>
    <loc>${base}/teen</loc>
    <lastmod>${lastmod}</lastmod>
  </url>
</urlset>
`;
}
