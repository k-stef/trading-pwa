# src/utils

Pure functions, no React dependency.

- `riskCalculations.ts` - `RISK_CONFIG` (fee 1 EUR, tax 0.25, risk 0.1-3.0 %, warning threshold 0.5) and `calculateRisk` (returns `RiskCalculationResult` from `src/types/riskManager/`). Formulas: see `GLOSSARY.md` (Risk Manager).
- `riskValidation.ts` - `validateRiskManagerInputs`, returns `{isValid, error}`.
- `formatters.ts` - `formatCurrency`, `formatPercentage`, `formatQuantity`.

## Pitfalls

- `accountBalance` (here) = `accountSize` (UI). Same concept.
- `calculateRiskAmount` exists here and again in `RiskManager.tsx` with a different meaning.
- `RISK_CONFIG.taxRate` and `transactionFee` are not used everywhere; components contain hard-coded `0.75` and `+ 1`.
- `RiskManagerConfig` in `src/types/riskManager/` lists different defaults than `RISK_CONFIG` and is stale.
- Unused: `validateNumericInput`, `hasEmptyValues`, `isEmpty`, `parseCurrency`, `parsePercentage`, `formatNumber`.
- `formatCurrency` uses `toFixed` with a dot, other places use `de-DE`. Display is inconsistent.
- Tests (`*.test.ts` next to each file) cover `riskCalculations`, `riskValidation` and `formatters` as characterization tests of the current behavior. Unused helpers are deliberately not tested.
