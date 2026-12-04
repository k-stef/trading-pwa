# TODO

Ticket list for this repo. Sequential numbers, never reuse one. The number goes into the commit: `type: #N Subject`.

Status: `[ ]` open, `[~]` in progress, `[x]` done.
Next free number: **12**

| # | Status | Title | Content |
|---|---|---|---|
| 1 | [x] | Docs: glossary and CLAUDE.md | `GLOSSARY.md`, `CLAUDE.md` at root and per tool/`utils`, `TODO.md`, README corrected |
| 2 | [ ] | Tests and typecheck as safety net | Tests for `riskCalculations`, `riskValidation`, `formatters`; script `typecheck` (`tsc --noEmit`) |
| 3 | [ ] | Calculation logic to utils | RRR/risk/reward (RiskManager), return calculation (ReturnCalc), `calculateAverageCost`; resolve duplicate `calculateRiskAmount`; each with a test |
| 4 | [ ] | Central constants | Tax, fee, risk threshold, background color `#181818` in `src/constants.ts`; unify the `>=`/`<=` boundary of the risk warning |
| 5 | [ ] | Shared slider | `CommittedSlider` + hook replaces 3 copies (`AccountSettings`, `CurrentPosition`, `NewPurchase`); fix fixed start value 10 in `CurrentPosition` |
| 6 | [ ] | Shared number field | `NumberField` replaces the Buy/Sell/RatioInput/CurrentPosition/NewPurchase fields; consistent decimal comma handling |
| 7 | [ ] | Tool registry | One module `{slug, name, component}` instead of numeric IDs in `Overview.tsx` and `ToolPage.tsx`; keep old URLs `/tool/1..3` working |
| 8 | [ ] | Cleanup and renames | `target-return-calc` -> `average-cost-calc`; remove dead code (`RiskRewardOutput`, unused helpers, stale types, unused props); derived state via `useMemo` |
| 9 | [ ] | Pre-commit hook into the repo | `.githooks/pre-commit` + `core.hooksPath`; additionally run tests and typecheck |
| 10 | [ ] | Update docs | Adapt `GLOSSARY.md` and all `CLAUDE.md` files to new names and paths |
| 11 | [ ] | Harness (`tp-*` skills) | Lifecycle from kps: start, develop, sync-plan, commit, review, ship, finish; `.claude/settings.json` |
