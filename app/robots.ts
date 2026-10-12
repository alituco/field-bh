import type { MetadataRoute } from "next";
import { fieldrushSiteUrl } from "./lib/fieldrush-site-metadata";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${fieldrushSiteUrl}/sitemap.xml`,
  };
}
