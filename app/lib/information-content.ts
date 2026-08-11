import type { Locale } from "./i18n";
import { arabicInformationPages } from "./information-content-ar";
import { englishInformationPages } from "./information-content-en";
import type { InformationPageCopy, InformationPageKey } from "./information-types";

export const informationPageCopy: Record<
  Locale,
  Record<InformationPageKey, InformationPageCopy>
> = {
  en: englishInformationPages,
  ar: arabicInformationPages,
};

export const informationPagePaths: Record<InformationPageKey, string> = {
  privacy: "/privacy",
  terms: "/terms",
  refunds: "/refunds",
  pricing: "/pricing",
};

export type { InformationPageKey } from "./information-types";
