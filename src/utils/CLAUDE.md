# src/utils

Pure functions, no React dependency.

- `riskCalculations.ts` - `RISK_CONFIG` (fee 1 EUR, tax 0.25, risk 0.1-3.0 %, warning threshold 0.5) and `calculateRisk` (returns `RiskCalculationResult` from `src/types/riskManager/`). Formulas: see `GLOSSARY.md` (Risk Manager).
  Also the trade-level functions `calculateTradeRisk`, `calculateTradeReward`, `calculateRiskRewardRatio`, `calculateRatioPercent` and `applyTax`.
- `returnCalculations.ts` - `calculateReturn` for the Return Calculator (null on invalid input).
- `averageCostCalculations.ts` - `calculateAverageCost` for the Average Cost Calculator (null on invalid input).
- `riskValidation.ts` - `validateRiskManagerInputs`, returns `{isValid, error}`.
- `formatters.ts` - `formatCurrency`, `formatPercentage`, `formatQuantity`.

## Pitfalls

- `accountBalance` (here) = `accountSize` (UI). Same concept.
- `calculateRiskAmount` = risk of the account (balance * risk %). The risk of a concrete trade is `calculateTradeRisk`. Do not mix them up.
- `RISK_CONFIG.taxRate` and `transactionFee` are used by the new calculation modules, but components still contain hard-coded `0.75` and `+ 1` (ticket #4). `returnCalculations` and `averageCostCalculations` import `RISK_CONFIG` from `riskCalculations` until constants are centralized.
- `RiskManagerConfig` in `src/types/riskManager/` lists different defaults than `RISK_CONFIG` and is stale.
- Unused: `validateNumericInput`, `hasEmptyValues`, `isEmpty`, `parseCurrency`, `parsePercentage`, `formatNumber`.
- `formatCurrency` uses `toFixed` with a dot, other places use `de-DE`. Display is inconsistent.
- Tests (`*.test.ts` next to each file) cover `riskCalculations`, `riskValidation` and `formatters` as characterization tests of the current behavior. Unused helpers are deliberately not tested.
