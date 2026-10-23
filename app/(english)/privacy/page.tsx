import { LegalDocumentPage } from "@/app/components/LegalPage";
import { legalDocumentForRoute } from "@/app/lib/legal-content";
import { pageMetadata } from "@/app/lib/fieldrush-site-metadata";

export const metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy Policy | Fieldrush",
  description:
    "How Fieldrush handles player accounts, bookings, ratings, recordings, privacy requests, and account deletion.",
});

export default function PrivacyPage() {
  return <LegalDocumentPage document={legalDocumentForRoute("/privacy")} />;
}
