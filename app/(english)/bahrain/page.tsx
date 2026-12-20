import { cityTitles } from "@/app/lib/fieldrush-city";
import { FieldrushLanding } from "@/app/components/FieldrushLanding";
import { pageMetadata } from "@/app/lib/fieldrush-site-metadata";

const title = cityTitles.bahrain;
const baseMetadata = pageMetadata({
  path: "/bahrain",
  title,
  description: "Find upcoming pickup football games in Bahrain. Check venues, kickoff times and prices, then book your position in the Fieldrush app.",
});

export const metadata = {
  ...baseMetadata,
  title: { absolute: title },
  keywords: ["Fieldrush Bahrain", "pickup football in Bahrain", "7v7 football"],
  alternates: { ...baseMetadata.alternates, languages: { "en-US": "/", "en-BH": "/bahrain", "x-default": "/" } },
  openGraph: { ...baseMetadata.openGraph, locale: "en_BH" },
};

export default function BahrainPage() {
  return <FieldrushLanding page="home" />;
}
