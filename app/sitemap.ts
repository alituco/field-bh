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

  return pages.flatMap((path) => {
    const englishUrl = `${fieldrushSiteUrl}${path}`;
    const arabicUrl = `${fieldrushSiteUrl}/ar${path}`;
    const shared = {
      lastModified: new Date("2026-08-11"),
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : 0.8,
      alternates: {
        languages: {
          en: englishUrl,
          ar: arabicUrl,
          "x-default": englishUrl,
        },
      },
    };

    return [
      { ...shared, url: englishUrl },
      { ...shared, url: arabicUrl },
    ];
  });
}
