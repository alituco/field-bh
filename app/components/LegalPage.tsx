import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { legalDocuments, type LegalDocument, legalHeadingId, legalEffectiveDate } from "@/app/lib/legal-content";
import "@/app/fieldrush-privacy.css";
import "@/app/fieldrush-policy.css";

export function LegalShell({ children }: { children: ReactNode }) {
  return <div className="fieldrush-privacy-page fieldrush-policy-page">
    <a className="fieldrush-privacy-skip" href="#legal-content">Skip to content</a>
    <header className="fieldrush-privacy-header"><div className="fieldrush-privacy-shell">
      <Link className="fieldrush-privacy-brand" href="/" aria-label="Fieldrush home">Fieldrush</Link>
      <nav aria-label="Main navigation"><Link href="/">Home</Link><Link href="/about">About</Link><a href="mailto:hello@fieldrush.gg">Contact</a></nav>
    </div></header>
    <main id="legal-content" className="fieldrush-privacy-shell">{children}</main>
    <footer className="fieldrush-privacy-footer"><div className="fieldrush-privacy-shell">
      <span>Fieldrush. Every game counts.</span><Link href="/">Back to Fieldrush</Link>
    </div></footer>
  </div>;
}

function inline(text: string): ReactNode[] {
  const pattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\((?:https?:\/\/|\/|mailto:)[^)]+\)|https?:\/\/[^\s]+|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g;
  return text.split(pattern).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{inline(part.slice(2, -2))}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <a key={index} href={link[2]}>{link[1]}</a>;
    if (/^https?:\/\//.test(part)) return <a key={index} href={part}>{part}</a>;
    if (/^[^\s]+@[^\s]+$/.test(part)) return <a key={index} href={`mailto:${part}`}>{part}</a>;
    return part;
  });
}

// Publication copies use a deliberately small Markdown vocabulary. Rendering
// through React escapes text; raw HTML and arbitrary link schemes never run.
export function LegalMarkdown({ markdown }: { markdown: string }) {
  const blocks = markdown.trim().split(/\n\s*\n/);
  return blocks.map((block, index) => {
    if (block.startsWith("# ")) return <h1 key={index}>{block.slice(2)}</h1>;
    if (block.startsWith("## ")) {
      const [heading, ...body] = block.slice(3).split("\n");
      return <Fragment key={index}><h2 id={legalHeadingId(heading)}>{heading}</h2>{body.length > 0 && <LegalMarkdown markdown={body.join("\n")} />}</Fragment>;
    }
    if (block.startsWith("|")) {
      const rows = block.split("\n").map((row) => row.replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim()));
      return <div className="legal-table-wrap" key={index} role="region" aria-label="Policy details" tabIndex={0}><table><thead><tr>{rows[0].map((cell, cellIndex) => <th key={cellIndex} scope="col">{inline(cell)}</th>)}</tr></thead><tbody>{rows.slice(2).map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{inline(cell)}</td>)}</tr>)}</tbody></table></div>;
    }
    return <p key={index} className={block.startsWith("[ ]") ? "legal-acknowledgment" : undefined}>{block.split(/ {2}\n/).map((line, lineIndex) => <Fragment key={lineIndex}>{lineIndex > 0 && <br />}{inline(line.replace(/\n/g, " "))}</Fragment>)}</p>;
  });
}

export function LegalDocumentPage({ document, archived = false }: { document: LegalDocument; archived?: boolean }) {
  return <LegalShell>
    <div className="legal-topline"><Link href="/legal">Legal &amp; policies</Link></div>
    {archived && <p className="legal-version-banner">Preserved version: <strong>{document.id}</strong>. <Link href={document.route}>Current policy page</Link></p>}
    <article className="legal-prose"><LegalMarkdown markdown={document.markdown} /></article>
    <section className="legal-copy" aria-label="Keep a copy">
      <h2>Keep a copy</h2>
      <p><a href={`/legal/versions/${document.file}`} download>Download this version</a> · <Link href={`/legal/versions/${document.id}`}>Version permalink</Link></p>
      <details><summary>Document integrity</summary><p>SHA-256 <code>{document.sha256}</code></p></details>
    </section>
  </LegalShell>;
}

export function LegalIndex() {
  return <LegalShell>
    <div className="fieldrush-privacy-intro"><p className="fieldrush-privacy-eyebrow">SEASON 0</p><h1>Legal &amp; policies</h1><p className="fieldrush-privacy-lead">The policies for Fieldrush’s adult Season 0 games, effective {legalEffectiveDate(legalDocuments[0].effectiveDate)}.</p></div>
    <div className="fieldrush-privacy-notice">
      {legalDocuments.map((document) => <section key={document.id}>
        <h2><Link href={document.route}>{document.title}</Link></h2>
        <p><Link href={`/legal/versions/${document.id}`}>Preserved version</Link> · <a href={`/legal/versions/${document.file}`} download>Download text</a></p>
        <p className="legal-document-id">{document.id}</p>
      </section>)}
      <section><h2><Link href="/referral-rules">Referral promotion rules</Link></h2><p>View the dedicated referral promotion rules page.</p></section>
      <section aria-labelledby="data-requests"><h2 id="data-requests">Privacy, recording and account requests</h2>
        <p>For a data copy, account deletion, recording review, removal of promotional content, or withdrawal of future promotional permission, email <a href="mailto:hello@fieldrush.gg">hello@fieldrush.gg</a>. Include the account name and contact details you use with Fieldrush, the request you want to make, and any relevant game date, link or timestamp.</p>
        <p>We may ask for information to verify your identity and locate the account or content. We will explain any information that must be retained and any limits on removal. Opening an email or reading this page does not submit or complete a request.</p>
      </section>
      <section><h2>Launch updates privacy</h2><p>A separate notice covers email addresses collected for launch updates. <Link href="/launch-updates/privacy">Read the launch updates privacy notice</Link>.</p></section>
    </div>
  </LegalShell>;
}
