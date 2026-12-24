/**
 * Canonical site URL, used for metadataBase, canonical/OG URLs,
 * sitemap.xml and robots.txt.
 *
 * Set NEXT_PUBLIC_SITE_URL to the real deployed URL (no trailing slash
 * needed) in Vercel after the first deploy, then redeploy. Until it is
 * set, the fallback below is only for local development — it is the
 * single documented place a localhost URL can appear.
 */
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const siteUrl = (rawSiteUrl ? rawSiteUrl : "http://localhost:3000").replace(/\/+$/, "");
