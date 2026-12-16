#!/usr/bin/env node
// Split a model bundle (as exported by the workbench) into the five files in /config.
// Usage: npm run config:split -- path/to/model.json
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const input = process.argv[2];
if (!input) {
  console.error("Usage: npm run config:split -- path/to/model.json");
  process.exit(1);
}

const bundle = JSON.parse(readFileSync(resolve(input), "utf8"));
const { format, schemaVersion, meta, categories, dimensions, motions, influences, interactions, interpretations } = bundle;
if (format !== "adaptive-selling-model") {
  console.error(`Expected format "adaptive-selling-model", got "${format}".`);
  process.exit(1);
}

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "config");
const files = {
  "dimensions.json": { meta, categories, dimensions },
  "motions.json": { motions },
  "influences.json": { influences },
  "interactions.json": { interactions },
  "interpretations.json": interpretations,
};
for (const [name, data] of Object.entries(files)) {
  writeFileSync(join(out, name), JSON.stringify(data, null, 2) + "\n");
  console.log(`wrote config/${name}`);
}
console.log(`\nDone (schema v${schemaVersion}). Run "npm test" to check the scenarios still behave plausibly.`);
