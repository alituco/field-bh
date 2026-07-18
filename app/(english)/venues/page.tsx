import { VenuesPageContent } from "@/app/components/VenuesPageContent";
import { localizedMetadata } from "@/app/lib/i18n";

export const metadata = localizedMetadata({
  locale: "en",
  englishPath: "/venues",
  title: "Venue Partnerships",
  description:
    "Field connects players, venues, competition, and community through football.",
});

export default function VenuesPage() {
  return <VenuesPageContent locale="en" />;
}
