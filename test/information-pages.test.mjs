import assert from "node:assert/strict";
import test from "node:test";

import { arabicInformationPages } from "../app/lib/information-content-ar.ts";
import { englishInformationPages } from "../app/lib/information-content-en.ts";

const informationPageCopy = {
  en: englishInformationPages,
  ar: arabicInformationPages,
};

const informationPagePaths = {
  privacy: "/privacy",
  terms: "/terms",
  refunds: "/refunds",
  pricing: "/pricing",
};

const pages = ["privacy", "terms", "refunds", "pricing"];

test("every public information page has complete English and Arabic copy", () => {
  for (const locale of ["en", "ar"]) {
    for (const page of pages) {
      const content = informationPageCopy[locale][page];
      assert.ok(content.title.length > 3, `${locale}/${page} needs a title`);
      assert.ok(content.description.length > 20, `${locale}/${page} needs a description`);
      assert.ok(content.sections.length >= 6, `${locale}/${page} needs complete sections`);
      assert.ok(informationPagePaths[page].startsWith("/"));
    }
  }
});

test("public pricing matches the configured Season Zero standard prices", () => {
  const pricing = informationPageCopy.en.pricing;
  assert.equal(pricing.summary?.[0].value, "3.000 BHD");
  assert.equal(pricing.summary?.[1].value, "20.000 BHD");

  const pricingText = JSON.stringify(pricing);
  assert.match(pricingText, /0\.600 BHD/);
  assert.match(pricingText, /4\.000 BHD/);
  assert.match(pricingText, /20%/);
});

test("refund summary exposes each standard cancellation band", () => {
  const refunds = informationPageCopy.en.refunds.summary ?? [];
  assert.deepEqual(
    refunds.map(({ label, value }) => ({ label, value })),
    [
      { label: "24+ hours before kickoff", value: "100% refund" },
      { label: "10–24 hours before kickoff", value: "50% refund" },
      { label: "Less than 10 hours", value: "No refund" },
      { label: "Field or venue cancellation", value: "100% refund" },
    ],
  );
});
