import Link from "next/link";

const navItems = [
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#solo-clans", label: "Solo & Clans" },
  { href: "/#season-zero", label: "Season Zero" },
  { href: "/#venues", label: "For Venues" },
  { href: "/about", label: "About" },
];

export function SiteHeader({ tone = "light" }: { tone?: "light" | "ink" }) {
  return (
    <header className={`site-header ${tone === "ink" ? "ink-header" : ""}`}>
      <div className="shell nav-shell">
        <Link className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">
            F
          </span>
          <span>FIELD</span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <Link className="button button-small button-dark" href="/waitlist">
            Apply for Season Zero
          </Link>
        </div>

        <details className="mobile-menu">
          <summary aria-label="Open navigation">
            <span />
            <span />
          </summary>
          <nav aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
            <Link className="button button-dark" href="/waitlist">
              Apply for Season Zero
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
