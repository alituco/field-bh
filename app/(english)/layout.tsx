import type { Metadata, Viewport } from "next";
import { GoogleAdsTag } from "../components/GoogleAdsTag";
import {
  fieldrushAppMetadata,
  fieldrushViewport,
} from "../lib/fieldrush-app-metadata";
import { fieldrushPageMetadata } from "../lib/fieldrush-site-metadata";
import "../globals.css";
import "../fieldrush-fonts.css";
import "../fieldrush-page.css";

export const metadata: Metadata = {
  ...fieldrushAppMetadata,
  ...fieldrushPageMetadata("/"),
  keywords: [
    "ranked pickup soccer",
    "7v7 soccer",
    "soccer Tempe",
    "soccer rankings",
    "Fieldrush",
  ],
};

export const viewport: Viewport = fieldrushViewport;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body><GoogleAdsTag />{children}</body>
    </html>
  );
}
