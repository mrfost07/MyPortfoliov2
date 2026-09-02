// Absolute origin for robots.txt / sitemap.xml, which both require absolute
// URLs. Prefers the explicit setting, then the platform-provided host.
export function siteUrl() {
    const explicit = process.env.NEXT_PUBLIC_APP_URL;
    if (explicit) return explicit.replace(/\/$/, '');

    // Vercel exposes the deployment host without a scheme.
    if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;

    // Netlify.
    if (process.env.URL) return process.env.URL.replace(/\/$/, '');

    return null;
}
