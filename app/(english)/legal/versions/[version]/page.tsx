import { notFound } from "next/navigation";
import { LegalDocumentPage } from "@/app/components/LegalPage";
import { legalDocuments } from "@/app/lib/legal-content";
import { pageMetadata } from "@/app/lib/fieldrush-site-metadata";

export const dynamicParams = false;
export function generateStaticParams() {
  return legalDocuments.map((document) => ({ version: document.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ version: string }> }) {
  const { version } = await params;
  const document = legalDocuments.find((entry) => entry.id === version);
  if (!document) notFound();
  return pageMetadata({ path: `/legal/versions/${version}`, title: `${document.title} — ${version} | Fieldrush`, description: "Preserved Fieldrush Season 0 publication copy, effective November 21, 2026." });
}

export default async function LegalVersionPage({ params }: { params: Promise<{ version: string }> }) {
  const { version } = await params;
  const document = legalDocuments.find((entry) => entry.id === version);
  if (!document) notFound();
  return <LegalDocumentPage document={document} archived />;
}
