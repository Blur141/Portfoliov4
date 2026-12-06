/**
 * Absolute site URL used for canonical links, Open Graph and the sitemap.
 * Set NEXT_PUBLIC_SITE_URL (e.g. https://niyas.dev) once you have a custom
 * domain; on Vercel the production URL is picked up automatically.
 */
export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}
