// Why Every Variable Is Now data2: The One-Liner.
// Writes one line to /output/entry.txt (1-200 chars, sealed gate).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Every variable is data2 because I ran a deduplication pass on the names and data2 was the only one with zero collisions, zero ambiguity, and zero surviving meaning.";

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`Line must be 1-200 non-whitespace characters on a single line, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
