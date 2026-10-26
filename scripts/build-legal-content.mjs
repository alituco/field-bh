import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const manifest = JSON.parse(readFileSync(new URL("public/legal/versions/manifest.json", root), "utf8"));
const formatDate = (date) => new Intl.DateTimeFormat("en-US", {
  month: "long", day: "numeric", year: "numeric", timeZone: "UTC",
}).format(new Date(`${date}T00:00:00Z`));
const readDocument = (entry) => {
  const markdown = readFileSync(new URL(`public/legal/versions/${entry.file}`, root), "utf8");
  assert.equal(createHash("sha256").update(markdown).digest("hex"), entry.sha256, `${entry.id}: archived copy changed`);
  assert.ok(markdown.includes(`**Version:** ${entry.id}`));
  assert.ok(markdown.includes(`**Effective date:** ${formatDate(entry.effectiveDate)}`));
  assert.doesNotMatch(markdown, /DRAFT|replace with approved|NOT YET EFFECTIVE/);
  return { ...entry, title: markdown.split("\n")[0].replace(/^# /, ""), markdown };
};
const documents = manifest.documents.map(readDocument);
const archived = (manifest.archivedDocuments ?? []).map(readDocument);
assert.ok(documents.every((entry) => entry.effectiveDate === manifest.effectiveDate));
assert.equal(new Set([...documents, ...archived].map(({ id }) => id)).size, documents.length + archived.length);
for (const [file, entries] of [["legal-documents.json", documents], ["legal-archive.json", archived]]) {
  const destination = new URL(`app/lib/${file}`, root);
  const output = `${JSON.stringify(entries, null, 2)}\n`;
  if (process.argv.includes("--check")) {
    assert.equal(readFileSync(destination, "utf8"), output, "Rendered legal content differs from the versioned publication copies. Run npm run legal:generate.");
    console.log(`Verified ${entries.length} exact legal copies and SHA-256 hashes in ${file}.`);
  } else {
    writeFileSync(destination, output);
    console.log(`Generated ${fileURLToPath(destination)}`);
  }
}
