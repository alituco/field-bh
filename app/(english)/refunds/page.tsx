import { LegalDocumentPage } from "@/app/components/LegalPage";
import { legalDocumentForRoute } from "@/app/lib/legal-content";
import { pageMetadata } from "@/app/lib/fieldrush-site-metadata";

export const metadata = pageMetadata({
  path: "/refunds",
  title: "Cancellation & Refund Policy | Fieldrush",
  description: "Season 0 cancellation windows, refunds, attendance review, injury requests, and preserved booking entitlements.",
});

export default function RefundsPage() {
  return <LegalDocumentPage document={legalDocumentForRoute("/refunds")} />;
}
