import { calculateReturn } from './returnCalculations';

describe('calculateReturn', () => {
  it('calculates a profit before and after taxes', () => {
    // 110 - 100 - 1 fee = 9 EUR profit on 100 EUR invested
    const result = calculateReturn(100, 1, 110, 1, 1);
    expect(result).not.toBeNull();
    expect(result!.euroBeforeTaxes).toBeCloseTo(9);
    expect(result!.percentBeforeTaxes).toBeCloseTo(9);
    expect(result!.euroAfterTaxes).toBeCloseTo(6.75);
    expect(result!.percentAfterTaxes).toBeCloseTo(6.75);
  });

  it('applies the after-tax factor to losses too (current behavior)', () => {
    // 90 - 100 - 1 fee = -11 EUR
    const result = calculateReturn(100, 1, 90, 1, 1);
    expect(result!.euroBeforeTaxes).toBeCloseTo(-11);
    expect(result!.euroAfterTaxes).toBeCloseTo(-8.25);
  });

  it('uses the quantities for invested amount and proceeds', () => {
    // buy 10 x 50 = 500, sell 10 x 60 = 600, fee 2 -> 98
    const result = calculateReturn(50, 10, 60, 10, 2);
    expect(result!.euroBeforeTaxes).toBeCloseTo(98);
    expect(result!.percentBeforeTaxes).toBeCloseTo(19.6);
  });

  it('supports different buy and sell quantities', () => {
    // buy 2 x 100 = 200, sell 1 x 150 = 150, fee 0 -> -50
    const result = calculateReturn(100, 2, 150, 1, 0);
    expect(result!.euroBeforeTaxes).toBeCloseTo(-50);
    expect(result!.percentBeforeTaxes).toBeCloseTo(-25);
  });

  it('returns null for invalid input', () => {
    expect(calculateReturn(NaN, 1, 110, 1, 1)).toBeNull();
    expect(calculateReturn(100, 1, NaN, 1, 1)).toBeNull();
    expect(calculateReturn(100, NaN, 110, 1, 1)).toBeNull();
    expect(calculateReturn(100, 1, 110, NaN, 1)).toBeNull();
    expect(calculateReturn(0, 1, 110, 1, 1)).toBeNull();
    expect(calculateReturn(100, 0, 110, 1, 1)).toBeNull();
    expect(calculateReturn(100, 1, 110, 0, 1)).toBeNull();
  });
});
