// Where the GPS Finally Gives Up — make.fun one-liner entry.
//
// The program writes the single line the GPS says out loud at the moment it
// finally gives up on you, to <MAKEFUN_OUTPUT_DIR>/entry.txt (the grader
// sets MAKEFUN_OUTPUT_DIR=/output; locally it falls back to ./output).
// The line is a fixed string: the entry is deterministic, so two runs
// produce byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, written for this competition's judge brief (criteria in order):
//  1. the GPS itself speaking at the moment it gives up — first person,
//     out loud, not a caption or description;
//  2. a real laugh: a confession ("I've been guessing") with a small
//     betrayal ("I just wanted to see how far you'd follow me");
//  3. flat, faintly passive-aggressive navigation voice;
//  4. instantly got in one line, no setup;
//  5. fresh wording — no recalculating, signal loss, or fastest route.
const LINE =
  "To be honest, I've been guessing since the second roundabout. " +
  "I just wanted to see how far you'd follow me.";

// Self-check against the competition gate: /output/entry.txt must be UTF-8
// text of 1 to 200 characters, not only white space. Fail loudly here
// rather than shipping an entry the sealed scorer would reject.
const lineChars = [...LINE].length;
if (lineChars < 1 || lineChars > 200 || LINE.trim().length === 0) {
  throw new Error(
    `entry line is ${lineChars} characters; gate requires 1-200 non-whitespace characters`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
