import Link from "next/link";
import { pageMetadata } from "@/app/lib/fieldrush-site-metadata";
import "./market.css";

const baseMetadata = pageMetadata({
  path: "/bahrain",
  title: "Fieldrush Bahrain | Coming Soon",
  description: "Fieldrush Bahrain is coming soon.",
});

export const metadata = {
  ...baseMetadata,
  title: { absolute: "Fieldrush Bahrain | Coming Soon" },
  keywords: ["Fieldrush Bahrain"],
  alternates: { ...baseMetadata.alternates, languages: { "en-US": "/", "en-BH": "/bahrain", "x-default": "/" } },
  openGraph: { ...baseMetadata.openGraph, locale: "en_BH" },
};

export default function BahrainPage() {
  return (
    <div className="bahrain-page">
      <header className="bahrain-header">
        <Link href="/bahrain" prefetch={false} className="bahrain-wordmark">Fieldrush</Link>
        <Link href="/?city=phoenix#cities" prefetch={false} className="bahrain-market-link">Switch to the US site</Link>
      </header>
      <main className="bahrain-main">
        <p className="bahrain-label">Fieldrush Bahrain</p>
        <h1>Coming soon</h1>
      </main>
    </div>
  );
}
