import Image from "next/image";
import Link from "next/link";

import { LanguageSwitcher } from "@/app/components/LanguageSwitcher";
import {
  localizedPath,
  localeRoot,
  sharedCopy,
  type Locale,
} from "@/app/lib/i18n";

export function SiteFooter({
  locale = "en",
  currentPath = "/",
}: {
  locale?: Locale;
  currentPath?: string;
}) {
  const copy = sharedCopy[locale];
  const root = localeRoot(locale);

  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Link
            aria-label="FIELD"
            className="brand brand-footer"
            href={root}
            dir="ltr"
          >
            <Image
              alt=""
              className="brand-glyph"
              height={36}
              src="/field-glyph.svg"
              width={31}
            />
            <span className="brand-letters">IELD</span>
          </Link>
          <p>{copy.footerLine}</p>
        </div>
        <nav className="footer-navigation" aria-label={copy.footerInformation}>
          <div className="footer-links">
            <strong>{copy.footerExplore}</strong>
            <Link href={`${root}#how-it-works`}>{copy.nav.how}</Link>
            <Link href={`${root}#solo-clans`}>{copy.nav.modes}</Link>
            <Link href={`${root}#season-zero`}>{copy.nav.season}</Link>
            <Link href={`${root}#venues`}>{copy.nav.venues}</Link>
            <Link href={localizedPath(locale, "/about")}>{copy.nav.about}</Link>
            <Link href={localizedPath(locale, "/waitlist")}>
              {copy.nav.apply}
            </Link>
          </div>
          <div className="footer-links">
            <strong>{copy.footerInformation}</strong>
            <Link href={localizedPath(locale, "/privacy")}>{copy.privacy}</Link>
            <Link href={localizedPath(locale, "/terms")}>{copy.terms}</Link>
            <Link href={localizedPath(locale, "/refunds")}>{copy.refunds}</Link>
            <Link href={localizedPath(locale, "/pricing")}>{copy.pricing}</Link>
          </div>
        </nav>
        <div className="footer-meta">
          <LanguageSwitcher currentPath={currentPath} locale={locale} />
          <span>{copy.footerDevelopment}</span>
          <a href="mailto:hello@field.bh" dir="ltr">
            hello@field.bh
          </a>
          <span dir="ltr">© 2026 Field</span>
        </div>
      </div>
    </footer>
  );
}
