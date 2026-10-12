import { InformationPageContent } from "@/app/components/InformationPageContent";
import { pageMetadata } from "@/app/lib/fieldrush-site-metadata";

export const metadata = pageMetadata({
  path: "/terms",
  title: "Terms and Conditions | Field",
  description: "The terms for using Field's website, app, organized matches, rankings, recordings, and related services.",
});

export default function TermsPage() {
  return <InformationPageContent page="terms" />;
}
