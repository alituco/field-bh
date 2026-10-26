import documents from "./legal-documents.json";
import archivedDocuments from "./legal-archive.json";

export const legalDocuments = documents;
export const legalVersions = [...documents, ...archivedDocuments];
export type LegalDocument = (typeof documents)[number];

export function legalEffectiveDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long", day: "numeric", year: "numeric", timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export function legalDocumentForRoute(route: string): LegalDocument {
  const document = documents.find((entry) => entry.route === route);
  if (!document) throw new Error(`Missing legal document for ${route}`);
  return document;
}

export function legalHeadingId(heading: string): string {
  if (heading.startsWith("Part A")) return "participation-waiver";
  if (heading.startsWith("Part B")) return "recording-consent";
  if (heading === "7. Audience and sharing") return "recording-notice";
  if (heading === "9. Permission for Fieldrush posts and promotions") return "promotional-use";
  if (heading === "10. Removal requests and changing my decision") return "removal-requests";
  return heading.replace(/^\d+\.\s*/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
