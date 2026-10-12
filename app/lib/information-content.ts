import { englishInformationPages } from "./information-content-en";
import type { InformationPageCopy, InformationPageKey } from "./information-types";

export const informationPageCopy: Record<InformationPageKey, InformationPageCopy> =
  englishInformationPages;

export const informationPagePaths: Record<InformationPageKey, string> = {
  privacy: "/privacy",
  terms: "/terms",
  refunds: "/refunds",
  pricing: "/pricing",
};

export type { InformationPageKey } from "./information-types";
