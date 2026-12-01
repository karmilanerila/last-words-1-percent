// Last Words at 1 Percent — a phone's final words as its battery dies.
//
// The joke: every phone owner has watched the battery sit at 1% far
// longer than 1% has any right to last. The phone notices too — and its
// last words call out the lie instead of begging for a charger.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I've been at 1% for 47 minutes. Either I'm a miracle of engineering, or the battery icon has been lying to us both.";

// The gate only accepts UTF-8 text of 1-200 characters, not whitespace
// alone. Refuse to write anything that would fail it, so a bad line can
// never silently ship as an invalid entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`last-words line is ${LINE.length} chars, outside the 1-200 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
// Write the line exactly, no trailing newline: every byte counts toward
// the 200-character gate, and the program must be deterministic — the
// same bytes on every run, so both grader runs gate identically.
writeFileSync(target, LINE, "utf8");
chmodSync(target, 0o644);

// Read back what was written and confirm it matches, byte for byte.
if (readFileSync(target, "utf8") !== LINE) {
  throw new Error("entry.txt read-back mismatch");
}
