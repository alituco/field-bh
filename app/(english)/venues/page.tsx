import { VenuesPageContent } from "@/app/components/VenuesPageContent";
import { pageMetadata } from "@/app/lib/fieldrush-site-metadata";

export const metadata = pageMetadata({
  path: "/venues",
  title: "Venue Partnerships",
  description:
    "Field connects players, venues, competition, and community through football.",
});

export default function VenuesPage() {
  return <VenuesPageContent />;
}
