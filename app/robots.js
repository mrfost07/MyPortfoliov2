// Keeps /admin and the API out of search results. Well-behaved crawlers honour
// this; the X-Robots-Tag header in middleware.js covers the ones that fetch
// pages directly, and neither is a substitute for auth (Supabase RLS is what
// actually protects the data).
import { siteUrl } from "@/utils/site-url";

export default function robots() {
  const base = siteUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/", "/api/"],
      },
    ],
    ...(base ? { sitemap: `${base}/sitemap.xml`, host: base } : {}),
  };
}
