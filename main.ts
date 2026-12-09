// Your Cat's One-Line Review of Your Life Choices
// A deterministic program: it writes one line, at most 199 characters,
// the review a cat would write about its human's life choices.
// No network, no randomness, no environment secrets — the line is fixed
// and composed below from its parts so the wording stays deliberate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review, built from three beats so the comic turn lands in one line:
//  1. the trade the human made (career over comfort),
//  2. the purchase that proves the misjudgement (money),
//  3. the verdict, with the cat's own standard of value (the sunbeam).
const BEATS: readonly string[] = [
  "You swapped a warm lap for a cold office",
  "bought a couch I'm banned from",
  "and call it a career.",
];

const VERDICT: string = "One star — the sunbeam never charged rent.";

// Join the beats with commas, then the verdict. The full line is:
// "You swapped a warm lap for a cold office, bought a couch I'm banned
//  from, and call it a career. One star — the sunbeam never charged rent."
function buildReview(): string {
  const body = BEATS.join(", ");
  return `${body} ${VERDICT}`;
}

function main(): void {
  const review = buildReview();

  // The gate allows 1 to 199 characters of non-blank UTF-8 text.
  const chars = [...review].length;
  if (chars < 1 || chars > 199) {
    throw new Error(`review is ${chars} characters, outside the 1-199 gate`);
  }
  if (review.trim().length === 0) {
    throw new Error("review must not be only white space");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, review, "utf8");
  // Files inside the output directory may carry their own mode; the
  // directory itself is never chmod'ed and never removed.
}

main();
