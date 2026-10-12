import type { Metadata, Viewport } from "next";
import "../globals.css";
import "../fieldrush-fonts.css";
import "../fieldrush-page.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://field.bh"),
  title: {
    default: "FIELD — Every Game Counts",
    template: "%s · FIELD",
  },
  description:
    "Field is building an open football ladder; organized matches, trusted rankings and recorded games. Starting in Bahrain.",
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
      "An open football ladder; organized matches, trusted rankings and recorded games. Starting in Bahrain.",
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
    description:
      "An open football ladder; organized matches, trusted rankings and recorded games. Starting in Bahrain.",
    images: ["/hero-match.webp"],
  },
  icons: {
    icon: [
      {
        url: "/field-mark.svg",
        type: "image/svg+xml",
      },
      {
        url: "/favicon-32x32.png",
        type: "image/png",
        sizes: "32x32",
      },
    ],
    shortcut: "/favicon-32x32.png",
    apple: [
      {
        url: "/apple-touch-icon.png",
        type: "image/png",
        sizes: "180x180",
      },
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "FIELD",
  },
};

export const viewport: Viewport = {
  themeColor: "#07110e",
  viewportFit: "cover",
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
