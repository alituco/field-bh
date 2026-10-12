import type { MetadataRoute } from "next";
import { fieldrushSiteUrl } from "./lib/fieldrush-site-metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/about",
    "/waitlist",
    "/venues",
    "/privacy",
    "/terms",
    "/refunds",
    "/pricing",
  ];

  return pages.map((path) => ({
    url: `${fieldrushSiteUrl}${path}`,
    lastModified: new Date("2026-08-11"),
    changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "" ? 1 : 0.8,
  }));
}
