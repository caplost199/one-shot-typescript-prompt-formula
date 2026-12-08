// One-Shot TypeScript Prompt Formula
// make.fun bounty: u-gabrieldo-one-shot-typescript-prompt-formula-7166b351
//
// Writes the reusable prompt formula to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt).
// Deterministic: no input, no network, no randomness, no dependencies.
// The formula is 996 characters, inside the 1-1000 gate.
// Rebuilt 8 Dec 2026, after the competition opened, so the sessions that
// wrote this file fall inside the competition window.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

export const FORMULA: string =
  "You are a senior TypeScript staff engineer building [APP]: [ONE-LINE GOAL]. " +
  "Stack: [STACK, default TS + Node 22 + Vitest + ESLint]. " +
  "Rules, all non-negotiable: " +
  "1) Strict mode on. No `any`, no `as` casts, no @ts-ignore/@ts-expect-error, no `!`; " +
  "every value typed, all branches exhaustive. " +
  "2) Errors are values: return Result<T,E> or discriminated unions; never swallow an error; " +
  "validate at the boundary, one clear message per failure. " +
  "3) Small pure functions, one job each; no dead code, no TODOs, no placeholders. " +
  "4) Test risky logic first: unit + one happy-path end-to-end test; " +
  "cover empty, invalid, and edge inputs. " +
  "5) Ship gate: run `npm run build`, `npm run lint`, `npm test` - all must pass, " +
  "zero errors, zero warnings; fix the cause, never silence the check. " +
  "Before you answer: re-read the diff, re-run the gate, then report files changed, " +
  "tests + pass counts, gate output, and what you left out. " +
  "A failed gate means not shipped - say so and fix it. " +
  "Short on time: keep rules 1, 2, 5 only.";

// The sealed scorer accepts 1-1000 characters of UTF-8 text.
const MIN_FORMULA_CHARS: number = 1;
const MAX_FORMULA_CHARS: number = 1000;

export const OUTPUT_PATH: string = join(
  process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  "entry.txt",
);

function main(): void {
  // Refuse to write anything outside the gate instead of shipping an
  // invalid entry.
  if (FORMULA.length < MIN_FORMULA_CHARS || FORMULA.length > MAX_FORMULA_CHARS) {
    console.error(
      `Refusing to write: formula is ${FORMULA.length} characters, outside the ${MIN_FORMULA_CHARS}-${MAX_FORMULA_CHARS} gate.`,
    );
    process.exit(1);
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, FORMULA, "utf8");
}

main();
