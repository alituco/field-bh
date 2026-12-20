import type { MetadataRoute } from "next";
import { fieldrushSiteUrl } from "./lib/fieldrush-site-metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = {
    "/": "2026-12-20",
    "/bahrain": "2026-12-20",
    "/about": "2026-11-21",
    "/privacy": "2026-10-23",
    "/terms": "2026-10-23",
    "/refunds": "2026-10-23",
    "/participation": "2026-10-23",
    "/legal": "2026-11-21",
    "/launch-updates/privacy": "2026-10-23",
  };

  return Object.entries(pages).map(([path, lastModified]) => ({
    url: `${fieldrushSiteUrl}${path}`,
    lastModified: new Date(lastModified),
    changeFrequency: path === "/" || path === "/bahrain" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "/" ? 1 : 0.8,
  }));
}
