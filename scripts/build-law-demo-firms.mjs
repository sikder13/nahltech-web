#!/usr/bin/env node
/**
 * Copy a campaign firms.with-tokens.json into content/law-demo/firms.json.
 *
 * Usage:
 *   node scripts/build-law-demo-firms.mjs path/to/firms.with-tokens.json
 *
 * Keeps the emailed slug, access_token and demo_url. Drops email and
 * contact_name. Sets logo_path when a local logo file already exists.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const sourcePath = process.argv[2];
if (!sourcePath) {
  console.error(
    "Usage: node scripts/build-law-demo-firms.mjs <firms.with-tokens.json>",
  );
  process.exit(1);
}

const root = process.cwd();
const outPath = path.join(root, "content/law-demo/firms.json");
const source = JSON.parse(readFileSync(sourcePath, "utf8"));
if (!Array.isArray(source)) {
  console.error("Source file must be a JSON array.");
  process.exit(1);
}

const firms = source.map((row) => {
  const slug = String(row.slug ?? "");
  const token = String(row.access_token ?? "");
  const expected = `https://nahltech.com/demo/law/${slug}/${token}`;
  if (row.demo_url !== expected) {
    throw new Error(`demo_url mismatch for ${slug}`);
  }
  const logoPath = [".svg", ".png", ".webp"]
    .map((ext) => `/demo/law/logos/${slug}${ext}`)
    .find((href) => existsSync(path.join(root, "public", href)));

  const rest = { ...row };
  delete rest.email;
  delete rest.contact_name;
  return { ...rest, logo_path: logoPath ?? null };
});

writeFileSync(outPath, `${JSON.stringify(firms, null, 2)}\n`);
console.log(`Wrote ${firms.length} firms to ${path.relative(root, outPath)}`);
