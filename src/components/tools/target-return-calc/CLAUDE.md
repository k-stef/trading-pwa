# Average Cost Calculator (tool 3)

New average buy-in after a follow-up purchase. Terms: `GLOSSARY.md` (Average Cost Calculator).

**Naming trap:** folder and main component are called `target-return-calc` / `TargetReturnCalc`, but `ToolPage.tsx` imports it as `AverageCostCalc`. Renaming is planned in `TODO.md`.

## Files

- `TargetReturnCalc.tsx` - state and validation (`useEffect`); the formula is `calculateAverageCost` in `src/utils/averageCostCalculations.ts`
- `CurrentPosition.tsx` - shares slider and "Current Buy-in" field
- `NewPurchase.tsx` - shares slider and price field for the new purchase
- `AverageCostDisplay.tsx` - result: old and new average, price change, investment

## Behavior

- Formula: `(currentShares*currentBuyin + newShares*newPrice + fee) / (currentShares + newShares)` with `fee = TRANSACTION_FEE` (1 EUR).
- The result only appears once buy-in and price are filled in.

## Pitfalls

- The fee comes from `TRANSACTION_FEE` in `src/constants.ts` in the calculation and in the displays (`NewPurchase`, `AverageCostDisplay`). The formula exists twice (display recomputes the new investment); keep them in sync.
- `CurrentPosition` starts its slider at a fixed 10, regardless of props.
- `currentShares` is a string, `newShares` is a number.
