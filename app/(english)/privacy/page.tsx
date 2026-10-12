import { InformationPageContent } from "@/app/components/InformationPageContent";
import { pageMetadata } from "@/app/lib/fieldrush-site-metadata";

export const metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy Policy | Field",
  description: "How Field collects, uses, protects, and shares personal data across its website, app, matches, payments, and recordings.",
});

export default function PrivacyPage() {
  return <InformationPageContent page="privacy" />;
}
