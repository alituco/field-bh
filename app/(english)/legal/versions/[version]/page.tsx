import { notFound } from "next/navigation";
import { LegalDocumentPage } from "@/app/components/LegalPage";
import { legalEffectiveDate, legalVersions } from "@/app/lib/legal-content";
import { pageMetadata } from "@/app/lib/fieldrush-site-metadata";

export const dynamicParams = false;
export function generateStaticParams() {
  return legalVersions.map((document) => ({ version: document.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ version: string }> }) {
  const { version } = await params;
  const document = legalVersions.find((entry) => entry.id === version);
  if (!document) notFound();
  return pageMetadata({ path: `/legal/versions/${version}`, title: `${document.title} — ${version} | Fieldrush`, description: `Preserved Fieldrush Season 0 publication copy, effective ${legalEffectiveDate(document.effectiveDate)}.` });
}

export default async function LegalVersionPage({ params }: { params: Promise<{ version: string }> }) {
  const { version } = await params;
  const document = legalVersions.find((entry) => entry.id === version);
  if (!document) notFound();
  return <LegalDocumentPage document={document} archived />;
}
