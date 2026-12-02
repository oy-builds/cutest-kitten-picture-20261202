// Cutest Kitten Picture Showdown — entry program.
// Writes the bundled kitten image to the output directory as entry.png.
// The image is shipped in the repo as kitten.png and copied byte-for-byte,
// so the output is identical on every run: no network, no clock, no randomness.
// Gate check (verified locally): entry.png is a whole PNG, 946,374 bytes
// (<= 1,048,576) and 1024x683 pixels (<= 1024x1024).

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const source = join(here, "kitten.png");
const dest = join(outDir, "entry.png");

const size = statSync(source).size;
if (size > 1048576) {
  throw new Error(`kitten.png is ${size} bytes, over the 1 MiB gate`);
}
mkdirSync(outDir, { recursive: true });
copyFileSync(source, dest);
console.log(`wrote ${dest} (${size} bytes)`);
