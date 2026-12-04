# src/utils

Pure functions, no React dependency.

- `riskCalculations.ts` - `RISK_CONFIG` (fee and warning threshold come from `src/constants.ts`, risk range 0.1-3.0 %) and `calculateRisk` (returns `RiskCalculationResult` from `src/types/riskManager/`). Formulas: see `GLOSSARY.md` (Risk Manager).
  Also the trade-level functions `calculateTradeRisk`, `calculateTradeReward`, `calculateRiskRewardRatio` and `calculateRatioPercent`.
- `tax.ts` - `applyTax` (keeps 75 %, also for negative values, see `TODO.md` #12).
- `returnCalculations.ts` - `calculateReturn` for the Return Calculator (null on invalid input).
- `averageCostCalculations.ts` - `calculateAverageCost` for the Average Cost Calculator (null on invalid input).
- `riskValidation.ts` - `validateRiskManagerInputs`, returns `{isValid, error}`.
- `formatters.ts` - `formatCurrency`, `formatPercentage`, `formatQuantity`.

## Pitfalls

- `accountBalance` (here) = `accountSize` (UI). Same concept.
- `calculateRiskAmount` = risk of the account (balance * risk %). The risk of a concrete trade is `calculateTradeRisk`. Do not mix them up.
- Fee, tax rate, warning threshold and background color live only in `src/constants.ts` (`TRANSACTION_FEE`, `TAX_RATE`, `RISK_WARNING_THRESHOLD`, `BACKGROUND_COLOR`). Never write `0.75`, `+ 1` or `#181818` in code.- Unused helpers were removed. Add new ones only together with their first use.
- `formatCurrency` uses `toFixed` with a dot, other places use `de-DE`. Display is inconsistent.
- Every module has a `*.test.ts` next to it. They started as characterization tests of the existing behavior.
