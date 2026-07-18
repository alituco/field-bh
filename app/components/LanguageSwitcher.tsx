"use client";

import Link from "next/link";

import { languagePath, localeNames, type Locale } from "@/app/lib/i18n";

export function LanguageSwitcher({
  locale,
  currentPath,
  className = "",
}: {
  locale: Locale;
  currentPath: string;
  className?: string;
}) {
  function rememberLanguage(nextLocale: Locale) {
    try {
      window.localStorage.setItem("field-language", nextLocale);
    } catch {
      // Navigation still works when storage is blocked.
    }
  }

  return (
    <div
      className={`language-switcher ${className}`.trim()}
      aria-label={locale === "ar" ? "اختيار اللغة" : "Language selection"}
      dir="ltr"
    >
      {(["en", "ar"] as const).map((candidate, index) => (
        <span key={candidate}>
          {index > 0 ? <i aria-hidden="true">|</i> : null}
          <Link
            aria-current={candidate === locale ? "page" : undefined}
            href={languagePath(candidate, currentPath)}
            hrefLang={candidate}
            lang={candidate}
            onClick={() => rememberLanguage(candidate)}
          >
            {localeNames[candidate]}
          </Link>
        </span>
      ))}
    </div>
  );
}
