import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const manifest = JSON.parse(readFileSync(new URL("public/legal/versions/manifest.json", root), "utf8"));
const documents = manifest.documents.map((entry) => {
  const markdown = readFileSync(new URL(`public/legal/versions/${entry.file}`, root), "utf8");
  assert.equal(createHash("sha256").update(markdown).digest("hex"), entry.sha256, `${entry.id}: archived copy changed`);
  assert.ok(markdown.includes(`**Version:** ${entry.id}`));
  assert.ok(markdown.includes("**Effective date:** November 21, 2026"));
  assert.doesNotMatch(markdown, /DRAFT|replace with approved|NOT YET EFFECTIVE/);
  return { ...entry, title: markdown.split("\n")[0].replace(/^# /, ""), markdown };
});
const destination = new URL("app/lib/legal-documents.json", root);
const output = `${JSON.stringify(documents, null, 2)}\n`;
if (process.argv.includes("--check")) {
  assert.equal(readFileSync(destination, "utf8"), output, "Rendered legal content differs from the versioned publication copies. Run npm run legal:generate.");
  console.log(`Verified ${documents.length} exact legal copies and SHA-256 hashes.`);
} else {
  writeFileSync(destination, output);
  console.log(`Generated ${fileURLToPath(destination)}`);
}
