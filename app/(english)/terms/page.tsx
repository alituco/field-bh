import { LegalDocumentPage } from "@/app/components/LegalPage";
import { legalDocumentForRoute } from "@/app/lib/legal-content";
import { pageMetadata } from "@/app/lib/fieldrush-site-metadata";

export const metadata = pageMetadata({
  path: "/terms",
  title: "Terms of Service | Fieldrush",
  description: "Fieldrush's US adult Season 0 terms for accounts, paid games, ratings, recordings, and community conduct.",
});

export default function TermsPage() {
  return <LegalDocumentPage document={legalDocumentForRoute("/terms")} />;
}
