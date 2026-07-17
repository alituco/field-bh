import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/waitlist", "/venues"];

  return pages.map((path) => ({
    url: `https://field.bh${path}`,
    lastModified: new Date("2026-07-17"),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
