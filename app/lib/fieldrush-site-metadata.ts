import type { Metadata } from "next";

export const fieldrushSiteUrl = "https://www.fieldrush.gg";

const shareTitle = "Fieldrush: Ranked Pickup Soccer";
const shareDescription =
  "Join refereed 7v7 soccer games solo. Earn skill rating, climb divisions, and make every game count.";
const shareImage = {
  url: "/fieldrush-link-preview.png",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Fieldrush. Every game counts. 7v7 · No team needed · Climb the ranks.",
};

export function fieldrushPageMetadata(path: "/" | "/about"): Metadata {
  return {
    metadataBase: new URL(fieldrushSiteUrl),
    title: { absolute: "Fieldrush" },
    description: shareDescription,
    alternates: { canonical: path },
    openGraph: {
      title: shareTitle,
      description: shareDescription,
      locale: "en_US",
      url: path,
      type: "website",
      siteName: "Fieldrush",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: shareDescription,
      images: [shareImage],
    },
  };
}
