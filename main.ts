// Funniest Programmer Joke — one-liner entry for make.fun.
// Writes a single 140-char-capped joke to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I deployed on Friday because my code promised it was ready. My code lied. So did the tests.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, JOKE, "utf8");
console.log(`Wrote ${JOKE.length} chars to ${outDir}/entry.txt`);
