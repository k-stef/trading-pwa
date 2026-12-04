# TODO

Ticket list for this repo. Sequential numbers, never reuse one. The number goes into the commit: `type: #N Subject`.

Status: `[ ]` open, `[~]` in progress, `[x]` done.
Next free number: **16**

Order decision: the slider tickets #5, #13 and #14 are postponed until the harness (#11) exists, then done with it. #6 (shared number field) touches the same files and follows them.

| # | Status | Title | Content |
|---|---|---|---|
| 1 | [x] | Docs: glossary and CLAUDE.md | `GLOSSARY.md`, `CLAUDE.md` at root and per tool/`utils`, `TODO.md`, README corrected |
| 2 | [x] | Tests and typecheck as safety net | Tests for `riskCalculations`, `riskValidation`, `formatters`; script `typecheck` (`tsc --noEmit`) |
| 3 | [x] | Calculation logic to utils | RRR/risk/reward (RiskManager), return calculation (ReturnCalc), `calculateAverageCost`; resolve duplicate `calculateRiskAmount`; each with a test |
| 4 | [x] | Central constants | Tax, fee, risk threshold, background color `#181818` in `src/constants.ts`; unify the `>=`/`<=` boundary of the risk warning (now `>` everywhere, matches what users saw before) |
| 5 | [ ] | Shared slider | `CommittedSlider` + hook replaces 3 copies (`AccountSettings`, `CurrentPosition`, `NewPurchase`); fix fixed start value 10 in `CurrentPosition` |
| 6 | [ ] | Shared number field | `NumberField` replaces the Buy/Sell/RatioInput/CurrentPosition/NewPurchase fields; consistent decimal comma handling |
| 7 | [x] | Tool registry | One module `{slug, name, component}` instead of numeric IDs in `Overview.tsx` and `ToolPage.tsx`; keep old URLs `/tool/1..3` working (redirect to slug URL) |
| 8 | [~] | Cleanup and renames | Done: `target-return-calc` -> `average-cost-calc`; dead code removed (`RiskRewardOutput`, `RatioOutput`, unused helpers, stale types, unused props). Open: derived state via `useMemo` (needs component tests first) |
| 9 | [x] | Pre-commit hook into the repo | `.githooks/pre-commit` + `core.hooksPath` (set by `npm run prepare`); additionally runs typecheck and tests; `.gitattributes` keeps LF |
| 10 | [x] | Update docs | Adapt `GLOSSARY.md` and all `CLAUDE.md` files to new names and paths |
| 11 | [x] | Harness (`tpwa-*` skills) | Lifecycle from kps: start, develop, sync-plan, commit, review, ship, finish; `.claude/settings.json`. Branch per ticket in its own worktree, no PR, local merge by `tpwa-finish`. Not yet tried on a real ticket: the first run (e.g. #5) is the dry run, fix the skills afterwards. |
| 12 | [ ] | Clarify: tax on losses | Question: should the 25 % tax also reduce a loss? Today the Return Calculator shows `loss * 0.75` after taxes (e.g. -11 EUR -> -8.25 EUR), which assumes tax-loss offsetting. Decide: keep, or show the loss unchanged after taxes. The Risk Manager applies the same factor to its reward after taxes. Behavior is pinned by a test in `returnCalculations.test.ts` and must be updated with the decision. |
| 13 | [ ] | Feedback: share counts above 200 | Average Cost Calculator: the share sliders (`CurrentPosition`, `NewPurchase`) stop at 200 (`max={200}`), but real positions are sometimes larger. Need a way to enter more than 200 shares. How is open (e.g. higher max, free number input next to the slider, or both). Do together with or after #5 (shared slider). |
| 14 | [ ] | Feedback: sliders hard to use for small values | Dragging the shares slider precisely below about 10 is difficult (200 steps on a short track). Open how to improve (e.g. non-linear scale, fine-tune +/- buttons, number input, smaller range with a "more" switch). Needs a decision on the interaction first, ideally decided together with #13 and #5. |
| 15 | [ ] | Configurable fee | Today the fee is fixed at 1 EUR per order (`TRANSACTION_FEE`); only the Return Calculator lets you pick 0/1/2 EUR. Make the fee adjustable for all tools (one setting, remembered between visits). Decide the UI first (settings page vs. field per tool). |
