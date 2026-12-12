import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";

const publication = new URL("../public/legal/versions/", import.meta.url);
const manifest = JSON.parse(readFileSync(new URL("manifest.json", publication), "utf8"));
const rendered = JSON.parse(readFileSync(new URL("../app/lib/legal-documents.json", import.meta.url), "utf8"));
const archived = JSON.parse(readFileSync(new URL("../app/lib/legal-archive.json", import.meta.url), "utf8"));
// These are the approved publication copies. Reading them does not record consent.
// A later policy release needs a new ID; never silently replace accepted text.
const archivedHashes = {
  "FR-PRIVACY-2026-11-21-V1": "11e3bedc52767e2c964cec929d9052c1a0e22e63162dd2088b5f03d2ceef9b0e",
  "FR-TERMS-2026-11-21-V1": "551c9a5a05a48dd1e1532a4122d281ee76d7f06b092d947e398f19d5c838e1dc",
  "FR-PARTICIPATION-2026-11-21-V1": "2ce1c8e8abe83b3d65518ad79085e55d7d9a779ada1944e098f3bc2c587f10b6",
  "FR-REFUNDS-2026-11-21-V1": "639b6ab6dbecf0e24c527202a13ac54d315b9d487323136a3ba755505e2c041c",
  "FR-RECORDING-2026-11-21-V1": "328572a143f920121f7eab2273268b32a3d9b59ff1a5def5cbc638c0afe11ba1",
};

test("every rendered policy and download is the exact archived consent copy", () => {
  assert.equal(manifest.effectiveDate, "2026-10-26");
  assert.deepEqual(manifest.documents.map(({ id }) => id).sort(), Object.keys(archivedHashes).map((id) => id.replace("2026-11-21", "2026-10-26")).sort());
  assert.equal(rendered.length, manifest.documents.length);
  for (const record of manifest.documents) {
    const bytes = readFileSync(new URL(record.file, publication));
    const hash = createHash("sha256").update(bytes).digest("hex");
    assert.equal(record.sha256, hash);
    const page = rendered.find(({ id }) => id === record.id);
    assert.equal(page.markdown, bytes.toString("utf8"));
    assert.equal(page.sha256, hash);
    assert.equal(record.file, `${record.id}.md`);
    assert.equal(record.effectiveDate, "2026-10-26");
    assert.match(page.markdown, /\*\*Effective date:\*\* October 26, 2026/);
    const previous = archived.find(({ id }) => id === record.id.replace("2026-10-26", "2026-11-21"));
    assert.ok(previous);
    assert.equal(page.markdown, previous.markdown.replaceAll("2026-11-21", "2026-10-26").replaceAll("November 21, 2026", "October 26, 2026"), "Only the publication ID and effective date change");
    assert.doesNotMatch(page.markdown, /DRAFT|NOT YET EFFECTIVE|replace with approved|_{6,}/);
  }
});

test("previously published version files and permalinks remain intact", () => {
  assert.deepEqual(manifest.archivedDocuments.map(({ id }) => id).sort(), Object.keys(archivedHashes).sort());
  assert.equal(archived.length, Object.keys(archivedHashes).length);
  for (const record of manifest.archivedDocuments) {
    const bytes = readFileSync(new URL(record.file, publication));
    const hash = createHash("sha256").update(bytes).digest("hex");
    assert.equal(hash, archivedHashes[record.id]);
    assert.equal(record.sha256, hash);
    assert.equal(archived.find(({ id }) => id === record.id).markdown, bytes.toString("utf8"));
  }
  const route = readFileSync(new URL("../app/(english)/legal/versions/[version]/page.tsx", import.meta.url), "utf8");
  assert.match(route, /legalVersions\.map/);
  assert.match(route, /legalVersions\.find/);
  assert.match(route, /legalEffectiveDate\(document\.effectiveDate\)/);
});

test("recording publications agree on the audience and retention", () => {
  for (const kind of ["PRIVACY", "PARTICIPATION", "RECORDING"]) {
    const document = rendered.find(({ id }) => id === `FR-${kind}-2026-10-26-V1`);
    assert.match(document.markdown, /only to signed-in Fieldrush users/);
    assert.match(document.markdown, /not offered for anonymous public viewing/);
    assert.match(document.markdown, /at least 365 days/);
    assert.match(document.markdown, /no automatic expiry/);
    assert.match(document.markdown, /removal or deletion requests/);
    assert.doesNotMatch(document.markdown, /\[ \] \*\*Public audience/);
  }
});

test("the release preserves saved booking rules and separate media acknowledgment", () => {
  const terms = rendered.find(({ route }) => route === "/terms").markdown;
  const refunds = rendered.find(({ route }) => route === "/refunds").markdown;
  const participation = rendered.find(({ route }) => route === "/participation").markdown;
  assert.match(terms, /minimum player numbers and format rules shown in the game listing and saved with your booking/);
  assert.doesNotMatch(terms, /at least five players per side/);
  assert.match(refunds, /stronger entitlement saved with an existing booking/);
  assert.match(refunds, /original payment method/);
  assert.match(participation, /separately from the injury release/);
  assert.match(participation, /routine booking must not silently reinstate withdrawn promotional permission/);
  assert.match(participation, /Reading or downloading this public copy does not sign it or record acceptance/);
});

test("Season 0 referrals keep existing entries and close at Phoenix midnight after March 31", () => {
  const rules = readFileSync(new URL("../public/legal/referral-rules.md", import.meta.url), "utf8");
  assert.match(rules, /through \*\*March 31, 2027\*\*/);
  assert.match(rules, /existing qualifying referrals still count/);
  assert.match(rules, /closes at \*\*12:00 a\.m\. on April 1, 2027\*\*/);
  assert.match(rules, /America\/Phoenix/);
  assert.match(rules, /Gift cards will be sent to confirmed winners by \*\*April 15, 2027\*\*/);
  assert.doesNotMatch(rules, /January (?:1|15), 2027/);
});
