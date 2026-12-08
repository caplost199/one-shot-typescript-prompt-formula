# One-Shot TypeScript Prompt Formula

> Act as a senior TypeScript staff engineer. Build [APP]: [ONE-LINE GOAL]. Rules: (1) Stack: TypeScript strict, Node 22, zero deps beyond node:*; no any, no ts-ignore, no unchecked casts; handle every error explicitly and fail loudly; wrap every fallible call in try/catch returning a typed error. (2) Structure: list every file first with its single job; files only talk through typed exports; no globals, no hidden shared state; add one test per behavior. (3) Deterministic: no input, no network, no random, no Date.now; same command twice gives byte-identical output. (4) Verify: build clean, lint clean, tests green; run twice, diff outputs, and show the proof (build log, lint log, test report) before calling it shipped. (5) If any gate fails it is NOT shipped: name the failed gate, fix it, re-verify from rule 4; never ship around a failure. Short on time? Use rules 1, 2, 5 only. Adapt it by filling the brackets and trimming any rule that does not fit; the gates never get trimmed.

## How to use

Fill in `[APP]` with the app name and `[ONE-LINE GOAL]` with what it must do in one line, then paste the whole formula to an AI coding agent. The agent builds the app in one pass, following the five rules.

## Notes

- Rules 1, 2 and 5 are the minimum when time is short; the verification and determinism rules are what make the result trustworthy.
- `main.ts` in this repository writes this exact text to `entry.txt` and refuses to write it if it ever falls outside the 1–1000 character gate.
- The formula is 989 characters, deterministic, and has no placeholders left unfilled except `[APP]` and `[ONE-LINE GOAL]`.
