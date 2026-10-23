import { LegalIndex } from "@/app/components/LegalPage";
import { pageMetadata } from "@/app/lib/fieldrush-site-metadata";

export const metadata = pageMetadata({
  path: "/legal",
  title: "Legal & Policies | Fieldrush",
  description: "Fieldrush Season 0 terms, privacy, participation, recording and refund policies, plus privacy and account request information.",
});

export default function LegalPage() {
  return <LegalIndex />;
}
