import { InformationPageContent } from "@/app/components/InformationPageContent";
import { pageMetadata } from "@/app/lib/fieldrush-site-metadata";

export const metadata = pageMetadata({
  path: "/pricing",
  title: "Field Prices | Clear Service Pricing",
  description: "Clear Season Zero prices for Field solo matches, clan fixtures, reliability deposits, recordings, and venue partnerships.",
});

export default function PricingPage() {
  return <InformationPageContent page="pricing" />;
}
