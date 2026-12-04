// Entry for make.fun news-image-20261203 (v2):
// "The World in One Day — Thursday 3 December 2026".
// Self-contained: copies the pre-rendered entry.png from this repo folder
// into the output directory. No network, no other files, deterministic.
// Fails loudly if entry.png is missing or the copy comes out empty.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const src = join(repoDir, "entry.png");
if (!existsSync(src)) {
  throw new Error(`entry.png not found next to main.ts (${src})`);
}

const envOut = (process.env.MAKEFUN_OUTPUT_DIR || "").trim();
const outDir = envOut ? envOut : "/output";
const dest = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(src, dest);
if (statSync(dest).size === 0) {
  throw new Error("entry.png copy came out empty");
}
