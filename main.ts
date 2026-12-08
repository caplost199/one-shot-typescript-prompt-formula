// One-Shot TypeScript Prompt Formula — entry for the make.fun bounty
// u-gabrieldo-one-shot-typescript-prompt-formula-7166b351
// Writes the reusable prompt formula to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Deterministic: no input, no network,
// no random values, no dependencies beyond node:*.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = `Act as a senior TypeScript staff engineer. Build [APP]: [ONE-LINE GOAL]. Rules: (1) Stack: TypeScript strict, Node 22, zero deps beyond node:*; no any, no ts-ignore, no unchecked casts; handle every error explicitly and fail loudly; wrap every fallible call in try/catch returning a typed error. (2) Structure: list every file first with its single job; files only talk through typed exports; no globals, no hidden shared state; add one test per behavior. (3) Deterministic: no input, no network, no random, no Date.now; same command twice gives byte-identical output. (4) Verify: build clean, lint clean, tests green; run twice, diff outputs, and show the proof (build log, lint log, test report) before calling it shipped. (5) If any gate fails it is NOT shipped: name the failed gate, fix it, re-verify from rule 4; never ship around a failure. Short on time? Use rules 1, 2, 5 only. Adapt it by filling the brackets and trimming any rule that does not fit; the gates never get trimmed.`;

const MIN_CHARS = 1;
const MAX_CHARS = 1000;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// Gate: the sealed scorer only accepts 1-1000 characters, so an
// out-of-gate formula must never reach entry.txt.
if (FORMULA.length < MIN_CHARS || FORMULA.length > MAX_CHARS) {
  console.error(
    `Refusing to write: formula is ${FORMULA.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate.`,
  );
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, FORMULA, "utf8");
console.log(`Wrote ${FORMULA.length} characters to ${outPath}`);
