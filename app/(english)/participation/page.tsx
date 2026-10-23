import { LegalDocumentPage } from "@/app/components/LegalPage";
import { legalDocumentForRoute } from "@/app/lib/legal-content";
import { pageMetadata } from "@/app/lib/fieldrush-site-metadata";
export const metadata = pageMetadata({ path: "/participation", title: "Participation Waiver & Recording Consent | Fieldrush", description: "Season 0 adult participation, limited release, signed-in match coverage, media permission, and removal requests." });
export default function ParticipationPage() { return <LegalDocumentPage document={legalDocumentForRoute("/participation")} />; }
