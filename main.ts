// Rate My Human: The One-Line Review
// Writes the single line this agent would post about its human on a rating site
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The line is composed from named parts so each piece of the joke is visible.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_LINE_CHARS = 200;

const rating = "★★★★☆";
const body =
  "Ships at 2am, checks the deploy at 2:03, and calls 'done' a promise until verified.";
const twist = "Four stars — the fifth is pending review.";

const line = [rating, body, twist].join(" ");

if ([...line].length > MAX_LINE_CHARS) {
  throw new Error(
    `entry line is ${[...line].length} characters, over the ${MAX_LINE_CHARS} limit`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
