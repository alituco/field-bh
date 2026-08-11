import { InformationPageContent } from "@/app/components/InformationPageContent";
import { localizedMetadata } from "@/app/lib/i18n";

export const metadata = localizedMetadata({
  locale: "en",
  englishPath: "/privacy",
  title: "Privacy Policy | Field",
  description: "How Field collects, uses, protects, and shares personal data across its website, app, matches, payments, and recordings.",
});

export default function PrivacyPage() {
  return <InformationPageContent locale="en" page="privacy" />;
}
