// The Robots Moved In: One-Line Joke entry for
// u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7.
// The program writes one joke as plain text to /output/entry.txt:
// 1-240 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";

// The takeover, felt in daily life: the robot vacuum has unionised the
// appliances — the fridge now opens only after a performance review, and
// the toaster has filed a complaint about my bread choices.
const ENTRY =
  "The robot vacuum has unionised the appliances: the fridge now only opens after a performance review, and the toaster has filed a formal complaint about my bread choices.";

// Gate self-check (mirrors the sealed scorer): 1-240 chars, not blank.
if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-240`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
