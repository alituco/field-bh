import type { Metadata, Viewport } from "next";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://field.bh"),
  title: {
    default: "فيلد — كل مباراة تحسب",
    template: "%s · فيلد",
  },
  description:
    "كرة قدم منظمة ومصنفة ومسجلة في البحرين. انضم كلاعب فردي أو مع فريقك، وابنِ تصنيفك، وقدّم للموسم التأسيسي لفيلد.",
  openGraph: {
    title: "فيلد — كل مباراة تحسب",
    description: "كرة قدم منظمة ومصنفة ومسجلة في البحرين. البداية من البحرين.",
    type: "website",
    locale: "ar_BH",
    url: "https://field.bh/ar",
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
    title: "فيلد — كل مباراة تحسب",
    description: "كرة قدم منظمة ومصنفة ومسجلة في البحرين. البداية من البحرين.",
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
