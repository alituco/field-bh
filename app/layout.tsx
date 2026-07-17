import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://field.bh"),
  title: {
    default: "FIELD — Every Game Counts",
    template: "%s · FIELD",
  },
  description:
    "Organized, ranked and recorded football in Bahrain. Join solo or compete with your clan in Field Season Zero.",
  keywords: [
    "football Bahrain",
    "Bahrain football app",
    "small-sided football",
    "football rankings",
    "football venues Bahrain",
    "Field Season Zero",
  ],
  openGraph: {
    title: "FIELD — Every Game Counts",
    description:
      "Organized, ranked and recorded football in Bahrain. Closed pilot launching September 2026.",
    type: "website",
    locale: "en_BH",
    url: "https://field.bh",
    siteName: "FIELD",
    images: [
      {
        url: "/hero-match.webp",
        width: 1586,
        height: 992,
        alt: "A small-sided football match under floodlights",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FIELD — Every Game Counts",
    description: "Organized, ranked and recorded football in Bahrain.",
    images: ["/hero-match.webp"],
  },
  icons: {
    icon: "/field-mark.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#07110e",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
