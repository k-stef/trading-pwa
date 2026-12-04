# Return Calculator (tool 1)

Return of a trade before and after taxes. Terms: `GLOSSARY.md` (Return Calculator).

## Files

- `ReturnCalc.tsx` - state (`buy`, `buyQty`, `sell`, `sellQty`, `selectedFeeButton`), parses the inputs and calls `calculateReturn` from `src/utils/returnCalculations.ts`
- `FeeInputs.tsx` - three buttons for fee 0, 1, 2 EUR (default 1)
- `PriceInputFields.tsx` - composes `BuyInputFields` and `SellInputFields`
- `BuyInputFields.tsx`, `SellInputFields.tsx` - nearly identical
- `Returns.tsx` - shows the result, nothing on invalid input
- Tests: `ReturnCalc.test.tsx` (6), `PriceInputFields.test.tsx` (2). The only tests in the repo.

## Behavior

- Changing the buy quantity also sets the sell quantity (`PriceInputFields`).
- A decimal comma is replaced when parsing in `ReturnCalc`.
- Valid only if `buy != 0` and both quantities are `> 0`.

## Pitfalls

- Taxes are also applied to losses (loss * 0.75). That is the current behavior and is covered by a test.
- Inputs are strings and are parsed on every render.
- Field markup (label behavior, clear button) is duplicated with the other tools.
