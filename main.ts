// One-Shot TypeScript Prompt Formula
// make.fun bounty: u-gabrieldo-one-shot-typescript-prompt-formula-7166b351
//
// Writes the reusable prompt formula to /output/entry.txt.
// Deterministic: no input, no network, no randomness, no dependencies.
// The formula is 996 characters / 996 bytes, inside the 1-1000 gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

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

export const OUTPUT_PATH: string = "/output/entry.txt";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, FORMULA, "utf8");
}

main();
