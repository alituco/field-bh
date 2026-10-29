import { readFileSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import { LegalMarkdown, LegalShell } from "@/app/components/LegalPage";
import { pageMetadata } from "@/app/lib/fieldrush-site-metadata";

export const dynamic = "force-static";

export const metadata = {
  ...pageMetadata({
    path: "/referral-rules",
    title: "Referral Promotion Rules | Fieldrush",
    description: "Fieldrush referral promotion rules and Apple non-sponsorship information.",
  }),
  robots: { index: false, follow: true },
};

export default function ReferralRulesPage() {
  const markdown = readFileSync(
    path.join(process.cwd(), "public/legal/referral-rules.md"),
    "utf8",
  );

  return <LegalShell>
    <div className="legal-topline"><Link href="/legal">Legal &amp; policies</Link></div>
    <article className="legal-prose"><LegalMarkdown markdown={markdown} /></article>
    <section className="legal-copy" aria-labelledby="apple-notice">
      <h2 id="apple-notice">Apple notice</h2>
      <p>Apple is not a sponsor of, and is not involved in, this promotion.</p>
    </section>
  </LegalShell>;
}
