import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Link className="brand brand-footer" href="/">
            <span className="brand-mark" aria-hidden="true">
              F
            </span>
            <span>FIELD</span>
          </Link>
          <p>
            Building the open football ladder. Starting in Bahrain.
          </p>
        </div>
        <div className="footer-links">
          <Link href="/#how-it-works">How it works</Link>
          <Link href="/#solo-clans">Solo & clans</Link>
          <Link href="/#season-zero">Season Zero</Link>
          <Link href="/#venues">For venues</Link>
          <Link href="/about">About Field</Link>
          <Link href="/waitlist">Apply for Season Zero</Link>
        </div>
        <div className="footer-meta">
          <span>Private development · Bahrain</span>
          <a href="mailto:hello@field.bh">hello@field.bh</a>
          <span>© 2026 Field</span>
        </div>
      </div>
    </footer>
  );
}
