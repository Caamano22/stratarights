import type { MetadataRoute } from "next";

const SITE_URL = "https://stratarights.ca";

// Fixed last-modified dates so the sitemap prerenders statically. With
// Cache Components enabled, new Date() would make it dynamic instead.
// Launch date for the original routes; content-page date for the guides.
const LAST_MODIFIED_LAUNCH = "2026-12-04";
const LAST_MODIFIED_GUIDES = "2026-12-05";
const LAST_MODIFIED_GUIDES_2 = "2026-12-07";
const LAST_MODIFIED_GUIDES_3 = "2026-12-09";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: Array<{
    path: string;
    priority: number;
    changeFrequency: "weekly" | "monthly";
    lastModified: string;
  }> = [
    { path: "", priority: 1, changeFrequency: "weekly", lastModified: LAST_MODIFIED_LAUNCH },
    { path: "/checker", priority: 0.8, changeFrequency: "monthly", lastModified: LAST_MODIFIED_LAUNCH },
    { path: "/levy-calculator", priority: 0.8, changeFrequency: "monthly", lastModified: LAST_MODIFIED_LAUNCH },
    { path: "/buyer-checklist", priority: 0.8, changeFrequency: "monthly", lastModified: LAST_MODIFIED_LAUNCH },
    { path: "/reserve-fund", priority: 0.8, changeFrequency: "monthly", lastModified: LAST_MODIFIED_LAUNCH },
    { path: "/letter", priority: 0.8, changeFrequency: "monthly", lastModified: LAST_MODIFIED_LAUNCH },
    { path: "/document-pack", priority: 0.8, changeFrequency: "monthly", lastModified: LAST_MODIFIED_GUIDES },
    { path: "/meetings", priority: 0.8, changeFrequency: "monthly", lastModified: LAST_MODIFIED_LAUNCH },
    { path: "/videos", priority: 0.8, changeFrequency: "monthly", lastModified: LAST_MODIFIED_GUIDES },
    { path: "/can-my-strata-fine-me", priority: 0.7, changeFrequency: "monthly", lastModified: LAST_MODIFIED_GUIDES },
    { path: "/strata-special-levy-bc", priority: 0.7, changeFrequency: "monthly", lastModified: LAST_MODIFIED_GUIDES },
    { path: "/condo-status-certificate-ontario", priority: 0.7, changeFrequency: "monthly", lastModified: LAST_MODIFIED_GUIDES },
    { path: "/bc-strata-depreciation-report", priority: 0.7, changeFrequency: "monthly", lastModified: LAST_MODIFIED_GUIDES },
    { path: "/dispute-strata-fine-bc", priority: 0.7, changeFrequency: "monthly", lastModified: LAST_MODIFIED_GUIDES },
    { path: "/bylaw-enforcement", priority: 0.7, changeFrequency: "monthly", lastModified: LAST_MODIFIED_GUIDES_2 },
    { path: "/renting-out-your-unit", priority: 0.7, changeFrequency: "monthly", lastModified: LAST_MODIFIED_GUIDES_2 },
    { path: "/strata-insurance-deductible", priority: 0.7, changeFrequency: "monthly", lastModified: LAST_MODIFIED_GUIDES_3 },
  ];

  return routes.map(({ path, priority, changeFrequency, lastModified }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
