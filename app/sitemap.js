import { siteUrl } from "@/utils/site-url";

// robots.js points at this. The portfolio is a single page with in-page
// anchors, so the homepage is the only indexable URL — /admin and /api are
// deliberately excluded.
export default function sitemap() {
  const base = siteUrl();

  // Sitemaps require absolute URLs. With no configured origin there's nothing
  // valid to emit, so return an empty set rather than a relative <loc>.
  if (!base) return [];

  return [
    {
      url: `${base}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
