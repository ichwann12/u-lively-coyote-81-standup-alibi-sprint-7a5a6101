// Standup Alibi Sprint — entry program.
//
// Writes one single-sentence excuse for missing the morning standup to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Stdlib only; no network; no input files; deterministic output.
//
// Strategy (see README.md): the field is saturated with parrot, smart
// speaker, smart lock, cat, toddler and alarm lines, so this entry takes a
// fresh appliance angle with a concrete, unexpected twist that lands inside
// one breath: the ice maker dispensing cubes in Morse code.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I missed standup because my ice maker started dispensing cubes in Morse code, and I couldn't leave until I'd decoded whether it was a cry for help.";

// The grader passes the output directory via MAKEFUN_OUTPUT_DIR; the
// harness default is /output. MAKEFUN_BOT_DIR is read-only on the grader,
// so it is never used here.
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR && process.env.MAKEFUN_OUTPUT_DIR.length > 0
    ? process.env.MAKEFUN_OUTPUT_DIR
    : "/output";

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Gate self-check: 1-180 chars, UTF-8, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 180 || ENTRY.trim().length === 0) {
  console.error(`entry.txt fails the gate: ${ENTRY.length} characters`);
  process.exit(1);
}
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
