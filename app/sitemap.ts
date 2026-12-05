import type { MetadataRoute } from "next";

const SITE_URL = "https://stratarights.ca";

// Fixed last-modified date (launch date) so the sitemap prerenders
// statically. With Cache Components enabled, new Date() would make it
// dynamic instead.
const LAST_MODIFIED = "2026-12-04";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: Array<{ path: string; priority: number; changeFrequency: "weekly" | "monthly" }> = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/checker", priority: 0.8, changeFrequency: "monthly" },
    { path: "/levy-calculator", priority: 0.8, changeFrequency: "monthly" },
    { path: "/buyer-checklist", priority: 0.8, changeFrequency: "monthly" },
    { path: "/reserve-fund", priority: 0.8, changeFrequency: "monthly" },
    { path: "/letter", priority: 0.8, changeFrequency: "monthly" },
    { path: "/meetings", priority: 0.8, changeFrequency: "monthly" },
  ];

  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency,
    priority,
  }));
}
