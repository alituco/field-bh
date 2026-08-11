import { InformationPageContent } from "@/app/components/InformationPageContent";
import { localizedMetadata } from "@/app/lib/i18n";

export const metadata = localizedMetadata({
  locale: "en",
  englishPath: "/pricing",
  title: "Field Prices | Clear Service Pricing",
  description: "Clear Season Zero prices for Field solo matches, clan fixtures, reliability deposits, recordings, and venue partnerships.",
});

export default function PricingPage() {
  return <InformationPageContent locale="en" page="pricing" />;
}
