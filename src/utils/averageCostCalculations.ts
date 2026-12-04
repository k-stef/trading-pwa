/**
 * Average Cost Calculator
 *
 * Pure calculation for the Average Cost Calculator tool.
 */

import { RISK_CONFIG } from './riskCalculations';

export interface AverageCostResult {
  newAvgBuyin: number;
  totalInvested: number;
}

/**
 * Calculate the new average buy-in after a follow-up purchase.
 *
 * Formula: (currentShares * currentBuyin + newShares * newPrice + fee) / (currentShares + newShares)
 * The fee is one transaction fee for the new purchase.
 *
 * @returns The result, or null if any input is zero or negative
 */
export function calculateAverageCost(
  currentShares: number,
  currentBuyin: number,
  newShares: number,
  newPrice: number
): AverageCostResult | null {
  if (currentShares <= 0 || currentBuyin <= 0 || newShares <= 0 || newPrice <= 0) {
    return null;
  }

  const oldTotalValue = currentShares * currentBuyin;
  const newPurchaseCost = newShares * newPrice + RISK_CONFIG.transactionFee;
  const totalInvested = oldTotalValue + newPurchaseCost;
  const totalShares = currentShares + newShares;

  return {
    newAvgBuyin: totalInvested / totalShares,
    totalInvested,
  };
}
