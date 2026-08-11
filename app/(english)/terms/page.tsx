import { InformationPageContent } from "@/app/components/InformationPageContent";
import { localizedMetadata } from "@/app/lib/i18n";

export const metadata = localizedMetadata({
  locale: "en",
  englishPath: "/terms",
  title: "Terms and Conditions | Field",
  description: "The terms for using Field's website, app, organized matches, rankings, recordings, and related services.",
});

export default function TermsPage() {
  return <InformationPageContent locale="en" page="terms" />;
}
