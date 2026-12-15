#!/usr/bin/env node
/**
 * Fail fast when the locally bundled font packages are missing.
 * The app must not depend on a CDN: the preview iframe may run without
 * outbound network access, and typography is part of the product identity.
 */
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const required = [
  "node_modules/@fontsource-variable/source-serif-4/index.css",
  "node_modules/@fontsource-variable/instrument-sans/index.css",
  "node_modules/@fontsource-variable/noto-sans-sc/index.css",
  "node_modules/@fontsource/noto-serif-sc/400.css",
  "node_modules/@fontsource/noto-serif-sc/600.css",
  "node_modules/@fontsource/jetbrains-mono/400.css",
  "node_modules/@fontsource/jetbrains-mono/500.css",
];

const missing = required.filter((file) => !existsSync(resolve(root, file)));

if (missing.length > 0) {
  console.error("Missing locally bundled font files:");
  for (const file of missing) console.error(`  - ${file}`);
  console.error("\nRun `npm install` before building the web app.");
  process.exit(1);
}

console.log(`Font check passed (${required.length} local stylesheets).`);
