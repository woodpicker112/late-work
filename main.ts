// Entry for make.fun: "One Line Only: The Late-for-Work Excuse Contest"
// Writes one line of text: an excuse someone gives for being late to
// work, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My elevator stopped on every floor \u2014 apparently it wanted to meet the whole building before taking me to work.";

// Gate: the excuse must be 1-120 characters, not whitespace-only.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(`excuse must be 1-120 non-blank characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
