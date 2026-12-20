import { cityTitles } from "./fieldrush-city";
import type { Metadata } from "next";

export const fieldrushSiteUrl = "https://www.fieldrush.gg";

const shareDescription =
  "Join refereed 7v7 soccer games solo. Earn skill rating, climb divisions, and make every game count.";
const shareImage = {
  url: "/fieldrush-link-preview.png",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Fieldrush. Every game counts. 7v7 · No team needed · Climb the ranks.",
};

export function pageMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Metadata {
  return {
    metadataBase: new URL(fieldrushSiteUrl),
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      locale: "en_US",
      url: path,
      type: "website",
      siteName: "Fieldrush",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage],
    },
  };
}

export function fieldrushPageMetadata(path: "/" | "/about"): Metadata {
  const title = path === "/" ? cityTitles.phoenix : "About Fieldrush | Ranked Pickup Soccer in Tempe";
  const description = path === "/"
    ? "Find upcoming pickup soccer games in Tempe and the Phoenix area. Check venues, kickoff times and prices, then book your position in the Fieldrush app."
    : shareDescription;
  return {
    ...pageMetadata({ path, title, description }),
    title: { absolute: title },
  };
}
