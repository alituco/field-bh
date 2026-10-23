import { LegalIndex } from "@/app/components/LegalPage";
import { pageMetadata } from "@/app/lib/fieldrush-site-metadata";
export const metadata = pageMetadata({ path: "/legal", title: "Policies & Document Versions | Fieldrush", description: "Read and save Fieldrush's Season 0 terms, privacy, participation, recording, and refund publication copies." });
export default function LegalPage() { return <LegalIndex />; }
