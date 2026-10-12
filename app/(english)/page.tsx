import { FieldrushLanding } from "@/app/components/FieldrushLanding";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Fieldrush — Every game counts" },
  description:
    "Ranked pickup soccer in Phoenix. Join a 7v7 game, play with a referee, and make every game count.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Fieldrush — Every game counts",
    description: "Ranked pickup soccer in Phoenix. Every game counts.",
    locale: "en_US",
    url: "/",
    type: "website",
    siteName: "Fieldrush",
    images: [],
  },
  twitter: {
    card: "summary",
    title: "Fieldrush — Every game counts",
    description: "Ranked pickup soccer in Phoenix. Every game counts.",
    images: [],
  },
};

export default function Home() {
  return <FieldrushLanding page="home" />;
}
