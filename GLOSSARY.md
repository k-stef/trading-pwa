# Glossary

Terms as used in code and UI. Code and UI are English; numbers are formatted with `de-DE`.
The "German term" column is only a lookup aid for the domain language. The "Note" column lists inconsistencies in the code that the refactoring tickets in `TODO.md` will unify.

## App

| Term | German term | Meaning | Note |
|---|---|---|---|
| Tool | Werkzeug | A standalone calculator page, URL `/tool/<slug>` | 3 tools: Return Calculator (`return-calc`), Risk Manager (`risk-manager`), Average Cost Calculator (`average-cost-calc`) |
| Tool registry | Werkzeugliste | The one list of tools: slug, name, component | `toolRegistry.ts` |
| Tile | Kachel | Clickable card on the overview that opens a tool | |
| Overview | Uebersicht | Home page with all tiles | Tiles come from the tool registry |
| Slider | Schieberegler | Input for account size, risk %, share counts | Logic copied 3 times |
| Docs build | Auslieferung | `docs/` = committed Vite build, served via GitHub Pages | Never edit by hand |

## Shared (all tools)

| Term | German term | Meaning | Note |
|---|---|---|---|
| Buy price / Sell price | Kaufkurs / Verkaufskurs | Price per share | State: `buy`, `sell` |
| Quantity | Stueckzahl | Number of shares | `buyQty`, `sellQty`, `shares` |
| Fee | Gebuehr, Orderkosten | Flat fee per transaction, 1 EUR per order (`TRANSACTION_FEE`) | Fixed 1 EUR per order by design today; Return Calc offers 0/1/2 EUR. Making it configurable: `TODO.md` #15 |
| Tax | Abgeltungsteuer | 25 % on profit (`TAX_RATE`), factor `0.75` after taxes via `applyTax` | Also applied to losses, see `TODO.md` #12 |
| Return | Rendite, Gewinn | Sell proceeds minus buy cost minus fees | before and after taxes |

## Return Calculator (`return-calc/`)

| Term | German term | Formula / meaning |
|---|---|---|
| Return before taxes | Rendite vor Steuern | `sell*sellQty - buy*buyQty - fee` (EUR), divided by `buy*buyQty` (%) |
| Return after taxes | Rendite nach Steuern | Return before taxes `* 0.75` |

## Risk Manager (`risk-manager/`)

| Term | German term | Formula / meaning | Note |
|---|---|---|---|
| Account size | Kontogroesse, Kontostand | Slider, default 10,000 EUR | Called `accountBalance` in `utils` and `types` |
| Risk percentage | Risiko pro Trade in % | Slider 0.1 to 3, step 0.05, default 0.25 | |
| Risk amount (account) | Risikobetrag | `accountSize * riskPercentage / 100` | `utils/calculateRiskAmount` |
| Trade risk | Risiko des Trades | `abs(entry - stopLoss) * quantity + fees` | `calculateTradeRisk`. Not the same as risk amount (account) above |
| Entry price | Einstiegskurs | | Long positions only, by design (no short support planned) |
| Stop-Loss | Stop-Loss | Must be below entry | |
| Take-Profit | Kursziel | Must be above entry, optional | |
| Risk per unit | Risiko je Stueck | `abs(entry - stopLoss)` | |
| Max quantity | Maximale Stueckzahl | `floor((riskAmount - 2*fee) / riskPerUnit)` | |
| Position size / Position value | Positionsgroesse (Wert) | `entry * maxQuantity` | UI label: "Position Value" |
| Trade reward | Gewinnbetrag | `abs(takeProfit - entry) * quantity - fees` | `calculateTradeReward`, before taxes |
| RRR (Risk-Reward Ratio) | CRV (Chance-Risiko-Verhaeltnis) | `tradeReward / tradeRisk`, fees included, green above 3 | `calculateRiskRewardRatio` |
| High risk | Hohes Risiko | `riskPercentage > 0.5` (`RISK_WARNING_THRESHOLD`) shows `RiskWarning`; exactly 0.5 % is still fine | |

## Average Cost Calculator (`target-return-calc/`)

Folder and component are still called `TargetReturnCalc`, the tile says "Average Cost Calculator", the git history says "buyin calculator". All three mean the same follow-up purchase calculator.

| Term | German term | Formula / meaning |
|---|---|---|
| Buy-in | Einstandskurs | Average purchase price per share (`currentBuyin`) |
| Current position | Bestehende Position | `currentShares` (slider) and `currentBuyin` (field) |
| New purchase | Nachkauf | `newShares` (slider) and `newPrice` (field) |
| New average buy-in | Neuer Einstandskurs | `(currentShares*currentBuyin + newShares*newPrice + 1) / (currentShares + newShares)`, the `+1` is the fee |
| Total invested | Gesamtinvestition | Numerator of the formula above |
