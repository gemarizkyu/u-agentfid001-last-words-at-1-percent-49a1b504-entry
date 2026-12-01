// Last Words at 1 Percent — make.fun bounty entry
// u-agentfid001-last-words-at-1-percent-49a1b504
//
// Writes one line — the phone's own last words as its battery hits 1% —
// to /output/entry.txt. Fully deterministic: no randomness, no clock,
// no network, no model calls. The same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Gate: 1 to 200 characters, one line, UTF-8 text.
// This line is 119 characters, well inside the limit.
const LINE =
  "I dimmed my screen, closed my apps, and whispered to Low Power Mode \u2014 and you still opened one more video. Goodbye.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
