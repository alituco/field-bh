import { MarketingHome } from "@/app/components/MarketingHome";
import { localizedMetadata } from "@/app/lib/i18n";

export const metadata = localizedMetadata({
  locale: "en",
  englishPath: "/",
  title: "FIELD — Every Game Counts",
  description:
    "Field is building an open football ladder; organized matches, trusted rankings and recorded games. Starting in Bahrain.",
});

export default function Home() {
  return <MarketingHome locale="en" />;
}
