import type { MetadataRoute } from "next";

const SITE_URL = "https://www.stratarights.ca";

// Fixed last-modified dates so the sitemap prerenders statically. With
// Cache Components enabled, new Date() would make it dynamic instead.
// All routes were retitled and re-canonicalised to www on 2026-12-11.

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: Array<{
    path: string;
    priority: number;
    changeFrequency: "weekly" | "monthly";
    lastModified: string;
  }> = [
    { path: "", priority: 1, changeFrequency: "weekly", lastModified: "2026-12-11" },
    { path: "/checker", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-11" },
    { path: "/levy-calculator", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-11" },
    { path: "/buyer-checklist", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-11" },
    { path: "/reserve-fund", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-11" },
    { path: "/letter", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-11" },
    { path: "/document-pack", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-11" },
    { path: "/meetings", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-11" },
    { path: "/videos", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-11" },
    { path: "/can-my-strata-fine-me", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-11" },
    { path: "/strata-special-levy-bc", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-11" },
    { path: "/condo-status-certificate-ontario", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-11" },
    { path: "/bc-strata-depreciation-report", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-11" },
    { path: "/dispute-strata-fine-bc", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-11" },
    { path: "/bylaw-enforcement", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-11" },
    { path: "/renting-out-your-unit", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-11" },
    { path: "/strata-insurance-deductible", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-11" },
    { path: "/strata-agm-guide-bc", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-11" },
  ];

  return routes.map(({ path, priority, changeFrequency, lastModified }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
