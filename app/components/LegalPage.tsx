import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { legalDocuments, legalHeadingId, type LegalDocument } from "@/app/lib/legal-content";
import "@/app/fieldrush-legal.css";

const legalLinks = [
  ["/terms", "Terms"], ["/privacy", "Privacy"],
  ["/participation", "Participation & recording"], ["/refunds", "Refunds"],
  ["/support", "Support"], ["/delete-account", "Delete account"],
  ["/legal", "Document versions"],
] as const;

export function LegalShell({ children }: { children: ReactNode }) {
  return <div className="legal-page">
    <a className="legal-skip" href="#legal-content">Skip to content</a>
    <header className="legal-header"><div className="legal-shell">
      <Link className="legal-brand" href="/" aria-label="Fieldrush home">Fieldrush<span aria-hidden="true">.</span></Link>
      <nav aria-label="Main navigation"><Link href="/">Home</Link><Link href="/legal">Legal</Link><Link href="/support">Get help <span aria-hidden="true">↗</span></Link></nav>
    </div></header>
    <main id="legal-content" className="legal-shell">{children}</main>
    <footer className="legal-footer"><div className="legal-shell">
      <div><Link className="legal-brand" href="/">Fieldrush<span aria-hidden="true">.</span></Link><p>Every game counts.</p></div>
      <nav aria-label="Policies and player support">{legalLinks.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</nav>
      <p className="legal-address">Fieldrush LLC<br />500 W 1st St, Mailbox 100<br />Tempe, AZ 85281<br /><a href="mailto:hello@fieldrush.gg">hello@fieldrush.gg</a></p>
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
  const headings = [...document.markdown.matchAll(/^## (.+)$/gm)].map((match) => match[1]);
  return <LegalShell>
    <div className="legal-topline"><p className="legal-eyebrow">SEASON 0 · LEGAL & PLAYER SUPPORT</p><Link href="/legal">All documents <span aria-hidden="true">↗</span></Link></div>
    {archived && <div className="legal-version-banner">Version archive · This is the preserved publication copy for <strong>{document.id}</strong>. <Link href={document.route}>Current policy page</Link></div>}
    <div className="legal-document-layout">
      <article className="legal-prose"><LegalMarkdown markdown={document.markdown} />
        <section className="legal-copy-box" aria-label="Keep a copy"><h2>Keep a copy</h2><p>The document displayed above matches this version’s downloadable text.</p><div className="legal-actions"><a className="legal-button" href={`/legal/versions/${document.file}`} download>Download this version <span aria-hidden="true">↓</span></a><Link href={`/legal/versions/${document.id}`}>Version permalink</Link></div><details><summary>Document integrity</summary><p>SHA-256 <code>{document.sha256}</code></p></details></section>
      </article>
      <aside className="legal-contents"><div><p className="legal-eyebrow">IN THIS DOCUMENT</p><nav aria-label="On this page">{headings.map((heading) => <a key={heading} href={`#${legalHeadingId(heading)}`}>{heading}</a>)}</nav><Link className="legal-help-link" href="/support">Questions or requests? <span aria-hidden="true">↗</span></Link></div></aside>
    </div>
  </LegalShell>;
}

export function LegalIndex() {
  return <LegalShell><div className="legal-support-intro"><p className="legal-eyebrow">CLEAR BEFORE YOU PLAY</p><h1>Your game. Your agreements.</h1><p>Read the policies for Fieldrush’s adult Season 0 games. Publication copies below are effective November 21, 2026. Your account or booking records the version you accepted.</p></div><div className="legal-document-cards">{legalDocuments.map((document) => <article key={document.id}><p className="legal-eyebrow">{document.id}</p><h2>{document.title}</h2><p>Effective November 21, 2026</p><Link href={document.route}>Read document <span aria-hidden="true">↗</span></Link><Link href={`/legal/versions/${document.id}`}>Archived publication copy</Link><a href={`/legal/versions/${document.file}`} download>Download Markdown</a></article>)}</div><div className="legal-copy-box"><h2>Launch updates</h2><p>The separate email signup notice remains available for launch-updates-v1 subscriptions.</p><Link href="/launch-updates/privacy">Read launch updates privacy</Link></div></LegalShell>;
}
