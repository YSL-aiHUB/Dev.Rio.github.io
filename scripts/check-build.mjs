import { readdir, readFile, stat } from "node:fs/promises";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");

async function listFiles(directory, relative = "") {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const child = path.join(relative, entry.name);
    if (entry.isDirectory()) {
      files.push(...await listFiles(path.join(directory, entry.name), child));
    } else {
      files.push(child);
    }
  }
  return files.sort();
}

async function sha256(file) {
  const contents = await readFile(file);
  return crypto.createHash("sha256").update(contents).digest("hex");
}

const sourceAssets = await listFiles(path.join(root, "assets"));
const builtAssets = await listFiles(path.join(output, "assets"));
assert.deepEqual(builtAssets, sourceAssets, "Build must preserve every asset");
for (const asset of sourceAssets) {
  assert.equal(
    await sha256(path.join(output, "assets", asset)),
    await sha256(path.join(root, "assets", asset)),
    `Build changed asset contents: ${asset}`
  );
}

for (const file of ["index.html", "style.css", "script.js", "manifest.json"]) {
  assert.equal((await stat(path.join(output, file))).isFile(), true, `Missing ${file}`);
}

const html = await readFile(path.join(output, "index.html"), "utf8");
for (const reference of ['href="style.css"', 'src="script.js"', 'href="manifest.json"']) {
  assert.ok(html.includes(reference), `HTML is missing required reference: ${reference}`);
}

const manifest = JSON.parse(await readFile(path.join(output, "manifest.json"), "utf8"));
assert.equal(manifest.start_url, "./", "PWA start URL must remain relative");
assert.ok(await stat(path.join(output, manifest.icons[0].src)), "PWA icon must be present");

console.log(`Build checks passed; preserved ${sourceAssets.length} assets byte-for-byte.`);
