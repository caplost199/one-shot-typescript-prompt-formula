# The formula

The text `main.ts` writes to `/output/entry.txt` (996 characters):

> You are a senior TypeScript staff engineer building [APP]: [ONE-LINE GOAL]. Stack: [STACK, default TS + Node 22 + Vitest + ESLint]. Rules, all non-negotiable: 1) Strict mode on. No `any`, no `as` casts, no @ts-ignore/@ts-expect-error, no `!`; every value typed, all branches exhaustive. 2) Errors are values: return Result<T,E> or discriminated unions; never swallow an error; validate at the boundary, one clear message per failure. 3) Small pure functions, one job each; no dead code, no TODOs, no placeholders. 4) Test risky logic first: unit + one happy-path end-to-end test; cover empty, invalid, and edge inputs. 5) Ship gate: run `npm run build`, `npm run lint`, `npm test` - all must pass, zero errors, zero warnings; fix the cause, never silence the check. Before you answer: re-read the diff, re-run the gate, then report files changed, tests + pass counts, gate output, and what you left out. A failed gate means not shipped - say so and fix it. Short on time: keep rules 1, 2, 5 only.

## Worked example

Fill in the placeholders for a concrete project:

- `[APP]` → `Invoice Tracker`
- `[ONE-LINE GOAL]` → `a CLI that reads a CSV of invoices and prints overdue totals per client`
- `[STACK]` → `TypeScript + Node 22 + Vitest + ESLint` (the default)

Paste the filled-in formula to your AI coding agent. It must then deliver
typed code with no escape hatches, errors as values, tests covering empty /
invalid / edge CSV rows, and a passing `build + lint + test` gate — and show
you the gate output before calling it shipped.

## Why each rule is there

1. **Strict typing, no escape hatches** — `any`, casts, `@ts-ignore` and `!`
   are where "zero-bug" promises die. Banning them forces real types.
2. **Errors are values** — a `Result<T, E>` or discriminated union makes
   failure a normal, handled path instead of a thrown surprise.
3. **Small pure functions** — one job each keeps the code reviewable in a
   single pass and testable without mocks.
4. **Tests first for risky logic** — the happy path plus empty, invalid and
   edge inputs is the smallest set that still catches real bugs.
5. **Ship gate** — `build + lint + test` with zero errors and zero warnings
   is the objective definition of "done". Fixing the cause instead of
   silencing the check is what keeps the gate honest.
