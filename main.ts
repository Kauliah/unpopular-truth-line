import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One brutally honest, slightly unpopular truth about the internet:
// people do not scroll out of boredom, they scroll to avoid the quiet
// moment when the feed stops and their own thoughts start.
const LINE =
  "People don't scroll because they're bored, they scroll because stopping means being alone with their thoughts.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`Line must be 1-200 characters, got ${LINE.length}`);
}

if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line with no line breaks");
}

// Exactly one sentence: one terminal period, no other sentence-ending
// punctuation that would split it into two.
const terminators = (LINE.match(/[.!?]/g) ?? []).length;
if (terminators !== 1 || !LINE.endsWith(".")) {
  throw new Error("Line must be exactly one sentence ending in a period");
}

// Tight wording, no padding to hide in: a repeated line has to survive
// being said aloud, so no leading or trailing space and no double spaces.
if (LINE !== LINE.trim() || LINE.includes("  ")) {
  throw new Error("Line must be trimmed with single spaces only");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
