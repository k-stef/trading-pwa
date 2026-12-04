# Average Cost Calculator (tool 3)

New average buy-in after a follow-up purchase. Terms: `GLOSSARY.md` (Average Cost Calculator).

**Naming trap:** folder and main component are called `target-return-calc` / `TargetReturnCalc`, but `ToolPage.tsx` imports it as `AverageCostCalc`. Renaming is planned in `TODO.md`.

## Files

- `TargetReturnCalc.tsx` - state and validation (`useEffect`); the formula is `calculateAverageCost` in `src/utils/averageCostCalculations.ts`
- `CurrentPosition.tsx` - shares slider and "Current Buy-in" field
- `NewPurchase.tsx` - shares slider and price field for the new purchase
- `AverageCostDisplay.tsx` - result: old and new average, price change, investment

## Behavior

- Formula: `(currentShares*currentBuyin + newShares*newPrice + 1) / (currentShares + newShares)`. The `+ 1` is the fee (1 EUR), hard-coded.
- The result only appears once buy-in and price are filled in.

## Pitfalls

- The fee is `RISK_CONFIG.transactionFee` in the calculation, but `NewPurchase` and `AverageCostDisplay` still show a hard-coded `+ 1` (ticket #4).
- `CurrentPosition` starts its slider at a fixed 10, regardless of props.
- `currentShares` is a string, `newShares` is a number.
