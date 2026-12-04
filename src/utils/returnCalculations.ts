/**
 * Return Calculator
 *
 * Pure calculation for the Return Calculator tool.
 */

import { applyTax } from './riskCalculations';

export interface ReturnResult {
  euroBeforeTaxes: number;
  percentBeforeTaxes: number;
  euroAfterTaxes: number;
  percentAfterTaxes: number;
}

/**
 * Calculate the return of a trade before and after taxes.
 *
 * Formula: profit = sell * sellQty - buy * buyQty - fee
 * Percent values are relative to the invested amount (buy * buyQty).
 * Taxes are applied to the profit, also if it is negative.
 *
 * @returns The result, or null if the input is invalid (NaN, buy price 0, quantity <= 0)
 */
export function calculateReturn(
  buy: number,
  buyQty: number,
  sell: number,
  sellQty: number,
  fee: number
): ReturnResult | null {
  const valid =
    !Number.isNaN(buy) &&
    !Number.isNaN(sell) &&
    !Number.isNaN(buyQty) &&
    !Number.isNaN(sellQty) &&
    buy !== 0 &&
    buyQty > 0 &&
    sellQty > 0;

  if (!valid) {
    return null;
  }

  const totalBuy = buy * buyQty;
  const totalSell = sell * sellQty;
  const profit = totalSell - totalBuy - fee;
  const profitAfterTaxes = applyTax(profit);

  return {
    euroBeforeTaxes: profit,
    percentBeforeTaxes: (profit / totalBuy) * 100,
    euroAfterTaxes: profitAfterTaxes,
    percentAfterTaxes: (profitAfterTaxes / totalBuy) * 100,
  };
}
