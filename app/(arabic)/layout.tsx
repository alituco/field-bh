import type { Metadata, Viewport } from "next";
import {
  fieldrushAppMetadata,
  fieldrushViewport,
} from "../lib/fieldrush-app-metadata";
import { fieldrushSiteUrl } from "../lib/fieldrush-site-metadata";
import "../globals.css";

export const metadata: Metadata = {
  ...fieldrushAppMetadata,
  metadataBase: new URL(fieldrushSiteUrl),
  title: {
    default: "فيلد: كل مباراة تحسب",
    template: "%s · فيلد",
  },
  description:
    "كرة قدم منظمة ومصنفة ومسجلة في البحرين. انضم كلاعب فردي أو مع فريقك، وابنِ تصنيفك، وقدّم للموسم التأسيسي لفيلد.",
  openGraph: {
    title: "فيلد: كل مباراة تحسب",
    description: "كرة قدم منظمة ومصنفة ومسجلة في البحرين. البداية من البحرين.",
    type: "website",
    locale: "ar_BH",
    url: "/ar",
    siteName: "FIELD",
    images: [
      {
        url: "/hero-match.webp",
        width: 1586,
        height: 992,
        alt: "مباراة كرة قدم تحت الكشافات",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "فيلد: كل مباراة تحسب",
    description: "كرة قدم منظمة ومصنفة ومسجلة في البحرين. البداية من البحرين.",
    images: ["/hero-match.webp"],
  },
};

export const viewport: Viewport = fieldrushViewport;

export default function ArabicRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
