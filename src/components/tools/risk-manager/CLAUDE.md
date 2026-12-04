# Risk Manager (tool 2)

Calculates how many shares can be bought for a given risk. Formulas and terms: `GLOSSARY.md` (Risk Manager). Calculation core: `src/utils/riskCalculations.ts`.

## Files

- `RiskManager.tsx` - container: state, validation via `useEffect`, parses inputs and calls the utils for RRR, risk, reward
- `AccountSettings.tsx` - two sliders (account size, risk %)
- `RatioInput.tsx` - entry, stop-loss, take-profit; also exports `PriceInput`
- `PositionSizeDisplay.tsx` - main result (quantity, value, risk, reward, RRR)
- `RiskWarning.tsx` - warning when risk is above 0.5 % (`isHighRisk`, exactly 0.5 % is still fine)

## Rules in code

- Long only by design (no short support planned): stop-loss must be below entry, take-profit above entry.
- Errors: first `validateRiskManagerInputs`, then the extra check in `RiskManager.tsx`.
- Fees: 2 x 1 EUR (entry + exit), included in risk and reward.

## Pitfalls

- All formulas live in `src/utils/riskCalculations.ts` and are tested. `RiskManager.tsx` only parses the strings and guards against NaN (`calculateTradeMetrics`).
- `useEffect` + `setState` for the result causes an extra render (open part of `TODO.md` #8).
- No UI tests for this tool yet, only the formula tests in `src/utils/`. Add UI tests before changing the state handling.
- `AccountSettings`: the risk label is based on the passed prop, not on the local slider value.
