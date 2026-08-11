import type { Metadata } from "next";

export type Locale = "en" | "ar";

export const localeNames: Record<Locale, string> = {
  en: "English",
  ar: "العربية",
};

export const sharedCopy = {
  en: {
    nav: {
      how: "How It Works",
      modes: "Solo & Clans",
      season: "Season Zero",
      venues: "For Venues",
      about: "About Us",
      apply: "Apply for Season Zero",
    },
    mainNavigation: "Main navigation",
    mobileNavigation: "Mobile navigation",
    openNavigation: "Open navigation",
    footerLine: "Building the open football ladder. Starting in Bahrain.",
    footerDevelopment: "Private development · Bahrain",
    footerExplore: "Explore",
    footerInformation: "Information",
    privacy: "Privacy Policy",
    terms: "Terms and Conditions",
    refunds: "Return and Refund Policy",
    pricing: "Clear prices for the services",
  },
  ar: {
    nav: {
      how: "شلون تشتغل فيلد",
      modes: "اللعب الفردي والفرق",
      season: "الموسم التأسيسي",
      venues: "للملاعب",
      about: "عن فيلد",
      apply: "قدّم على الموسم التأسيسي",
    },
    mainNavigation: "التنقل الرئيسي",
    mobileNavigation: "التنقل على الهاتف",
    openNavigation: "افتح قائمة التنقل",
    footerLine: "نبني سلم كروي مفتوح. البداية من البحرين.",
    footerDevelopment: "تطوير خاص · البحرين",
    footerExplore: "اكتشف فيلد",
    footerInformation: "معلومات مهمة",
    privacy: "سياسة الخصوصية",
    terms: "الشروط والأحكام",
    refunds: "سياسة الإرجاع والاسترجاع",
    pricing: "أسعار الخدمات بوضوح",
  },
} as const;

export function localeRoot(locale: Locale) {
  return locale === "ar" ? "/ar" : "/";
}

export function localizedPath(locale: Locale, englishPath: string) {
  const normalized =
    englishPath === "/" ? "" : `/${englishPath.replace(/^\/+|\/+$/g, "")}`;
  return locale === "ar" ? `/ar${normalized}` : normalized || "/";
}

export function languagePath(locale: Locale, currentPath: string) {
  const [rawPath, hash] = currentPath.split("#", 2);
  const englishPath =
    rawPath === "/ar"
      ? "/"
      : rawPath.startsWith("/ar/")
        ? rawPath.slice(3)
        : rawPath || "/";
  const target = localizedPath(locale, englishPath);
  return hash ? `${target}#${hash}` : target;
}

export function pageAlternates(englishPath: string) {
  const english = localizedPath("en", englishPath);
  const arabic = localizedPath("ar", englishPath);
  return {
    canonical: english,
    languages: {
      en: english,
      ar: arabic,
      "x-default": english,
    },
  };
}

export function localizedMetadata({
  locale,
  englishPath,
  title,
  description,
}: {
  locale: Locale;
  englishPath: string;
  title: string;
  description: string;
}): Metadata {
  const canonical = localizedPath(locale, englishPath);
  const alternates = pageAlternates(englishPath);

  return {
    title: locale === "ar" ? { absolute: title } : title,
    description,
    alternates: {
      canonical,
      languages: alternates.languages,
    },
    openGraph: {
      title,
      description,
      locale: locale === "ar" ? "ar_BH" : "en_BH",
      alternateLocale: [locale === "ar" ? "en_BH" : "ar_BH"],
      url: canonical,
      type: "website",
      siteName: "FIELD",
      images: [
        {
          url: "/hero-match.webp",
          width: 1586,
          height: 992,
          alt:
            locale === "ar"
              ? "مباراة كرة قدم تحت الكشافات"
              : "A small-sided football match under floodlights",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/hero-match.webp"],
    },
  };
}
