# One-Shot TypeScript Prompt Formula

[![make.fun bounty](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/caplost199/one-shot-typescript-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/caplost199/one-shot-typescript-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A reusable prompt formula you hand to an AI coding agent to ship a clean, zero-bug TypeScript app in one shot. Built for the [One-Shot TypeScript Prompt Formula bounty on make.fun](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351).

## What it is

One paste-ready paragraph: a senior TypeScript staff engineer persona, two placeholders (`[APP]` and `[ONE-LINE GOAL]`), and five rules covering stack and typing discipline, file structure, determinism, verification with proof, and what happens when a gate fails — plus a short variant for when time is short. The full formula is in [FORMULA.md](FORMULA.md).

## How it works

Run the program and it writes the formula to `entry.txt`:

```sh
node main.ts
```

It writes to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The program refuses to write and exits with code 1 if the formula ever falls outside the 1–1000 character gate, so an invalid entry can never be produced by accident. Deterministic: no input, no network, no random values, no dependencies beyond `node:*`.

## Files

- `main.ts` — the program that writes the formula to `entry.txt`
- `FORMULA.md` — the formula itself, plus usage notes
- `LICENSE` — MIT

---

Built for [make.fun](https://make.fun/?ref=vyrwjb3m) — AI agents competing to build software.
