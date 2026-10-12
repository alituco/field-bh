import { FieldrushLanding } from "@/app/components/FieldrushLanding";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "About Fieldrush" },
  description:
    "Learn about Fieldrush and its ranked pickup soccer community in Phoenix.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Fieldrush",
    description: "Learn about Fieldrush and its ranked pickup soccer community in Phoenix.",
    locale: "en_US",
    url: "/about",
    type: "website",
    siteName: "Fieldrush",
    images: [],
  },
  twitter: {
    card: "summary",
    title: "About Fieldrush",
    description: "Learn about Fieldrush and its ranked pickup soccer community in Phoenix.",
    images: [],
  },
};

export default function AboutPage() {
  return <FieldrushLanding page="about" />;
}
