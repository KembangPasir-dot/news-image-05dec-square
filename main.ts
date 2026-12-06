// The World on Saturday — make.fun entry news-image-20261205
// Copies the rendered front page (front_page.png, next to this file) to
// $MAKEFUN_OUTPUT_DIR/entry.png, verifying the copy byte for byte.
// Node 22, standard library only, no network.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const entryDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(entryDir, "front_page.png");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  fail("MAKEFUN_OUTPUT_DIR is not set");
}
const outputPath = join(outputDir, "entry.png");

// 1. Source must exist.
if (!existsSync(sourcePath)) {
  fail(`source image not found: ${sourcePath}`);
}

// 2. Source must be non-empty.
const sourceStat = statSync(sourcePath);
if (sourceStat.size === 0) {
  fail(`source image is empty: ${sourcePath}`);
}

// 3. Source must start with the PNG magic bytes.
const sourceBytes = readFileSync(sourcePath);
if (sourceBytes.length < PNG_MAGIC.length || !sourceBytes.subarray(0, PNG_MAGIC.length).equals(PNG_MAGIC)) {
  fail(`source image is not a PNG (bad magic bytes): ${sourcePath}`);
}

// 4. Create the output directory only if it is missing; never wipe it.
if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}

copyFileSync(sourcePath, outputPath);

// 5. The written output must be byte-identical to the source.
const outputBytes = readFileSync(outputPath);
if (!outputBytes.equals(sourceBytes)) {
  fail(`output does not match source: ${outputPath}`);
}

// 6. Output file size must match the source file size exactly.
const outputStat = statSync(outputPath);
if (outputStat.size !== sourceStat.size) {
  fail(
    `output size mismatch: expected ${sourceStat.size} bytes, got ${outputStat.size} bytes: ${outputPath}`,
  );
}

console.log(`wrote ${outputPath} (${outputBytes.length} bytes)`);
