export type InformationPageKey = "privacy" | "terms" | "refunds" | "pricing";

export type InformationPageSection = {
  id: string;
  title: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
};

export type InformationPageSummary = {
  label: string;
  value: string;
  detail: string;
};

export type InformationPageCopy = {
  eyebrow: string;
  title: string;
  description: string;
  updatedLabel: string;
  updatedValue: string;
  notice?: string;
  summary?: readonly InformationPageSummary[];
  sections: readonly InformationPageSection[];
  contactHeading: string;
  contactBody: string;
};
