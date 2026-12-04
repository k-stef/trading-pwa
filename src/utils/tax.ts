import { TAX_RATE } from '../constants';

/**
 * Apply the tax to a profit value: keeps (1 - TAX_RATE) of it.
 *
 * Note: the factor is also applied to negative values (see TODO.md #12).
 */
export function applyTax(value: number): number {
  return value * (1 - TAX_RATE);
}
