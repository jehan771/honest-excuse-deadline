// The Honest Excuse — one line for the boss, honest enough to work.
// Chosen from 68 candidates scored against the judge brief (boss might
// accept it, funny twist, specific-and-small honesty, relatability,
// lands as one line) and iterated until two consecutive rounds brought
// no improvement. Deterministic: same line on every run.

import { writeFileSync } from "node:fs";

const line =
  "Sorry — it was done Tuesday, but I checked one number, a second number disagreed, and the two of them have been arguing in the spreadsheet ever since.";

// Local gate guard: the sealed scorer accepts UTF-8 text of 1-280
// characters, not only white space. Fail loudly here rather than
// silently shipping an invalid entry.
const charCount = [...line].length;
if (charCount < 1 || charCount > 280 || line.trim().length === 0) {
  throw new Error(`entry line fails the 1-280 character gate: ${charCount}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must be a single line");
}

// Write the single line (plus a trailing newline) to the harness output
// path. The /output directory itself is the grader's mount point: never
// delete, move, or chmod it — only write the file inside it.
writeFileSync("/output/entry.txt", line + "\n", "utf8");
