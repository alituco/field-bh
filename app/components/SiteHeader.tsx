import Image from "next/image";
import Link from "next/link";

import { LanguageSwitcher } from "@/app/components/LanguageSwitcher";
import {
  localizedPath,
  localeRoot,
  sharedCopy,
  type Locale,
} from "@/app/lib/i18n";

export function SiteHeader({
  tone = "light",
  locale = "en",
  currentPath = "/",
}: {
  tone?: "light" | "ink";
  locale?: Locale;
  currentPath?: string;
}) {
  const copy = sharedCopy[locale];
  const root = localeRoot(locale);
  const navItems = [
    { href: `${root}#how-it-works`, label: copy.nav.how },
    { href: `${root}#solo-clans`, label: copy.nav.modes },
    { href: `${root}#season-zero`, label: copy.nav.season },
    { href: `${root}#venues`, label: copy.nav.venues },
    { href: localizedPath(locale, "/about"), label: copy.nav.about },
  ];

  return (
    <header className={`site-header ${tone === "ink" ? "ink-header" : ""}`}>
      <div className="shell nav-shell">
        <Link aria-label="FIELD" className="brand" href={root} dir="ltr">
          <Image
            alt=""
            className="brand-glyph"
            height={36}
            priority
            src="/field-glyph.svg"
            width={31}
          />
          <span className="brand-letters">IELD</span>
        </Link>

        <nav className="desktop-nav" aria-label={copy.mainNavigation}>
          {navItems.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <LanguageSwitcher
            className="header-language-switcher"
            currentPath={currentPath}
            locale={locale}
          />
          <Link
            className="button button-small button-dark"
            href={localizedPath(locale, "/waitlist")}
          >
            {copy.nav.apply}
          </Link>
        </div>

        <details className="mobile-menu">
          <summary aria-label={copy.openNavigation}>
            <span />
            <span />
          </summary>
          <nav aria-label={copy.mobileNavigation}>
            {navItems.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
            <LanguageSwitcher
              className="mobile-language-switcher"
              currentPath={currentPath}
              locale={locale}
            />
            <Link
              className="button button-dark"
              href={localizedPath(locale, "/waitlist")}
            >
              {copy.nav.apply}
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
