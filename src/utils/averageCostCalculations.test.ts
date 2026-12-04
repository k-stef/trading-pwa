import { calculateAverageCost } from './averageCostCalculations';

describe('calculateAverageCost', () => {
  it('includes the 1 EUR fee of the new purchase', () => {
    // 10 @ 100 = 1000, new 10 @ 80 = 800 + 1 fee, total 1801 / 20 shares
    const result = calculateAverageCost(10, 100, 10, 80);
    expect(result).not.toBeNull();
    expect(result!.totalInvested).toBeCloseTo(1801);
    expect(result!.newAvgBuyin).toBeCloseTo(90.05);
  });

  it('raises the average when buying above the current buy-in', () => {
    const result = calculateAverageCost(10, 100, 10, 120);
    expect(result!.newAvgBuyin).toBeGreaterThan(100);
  });

  it('returns null if any input is zero or negative', () => {
    expect(calculateAverageCost(0, 100, 10, 80)).toBeNull();
    expect(calculateAverageCost(10, 0, 10, 80)).toBeNull();
    expect(calculateAverageCost(10, 100, 0, 80)).toBeNull();
    expect(calculateAverageCost(10, 100, 10, 0)).toBeNull();
    expect(calculateAverageCost(10, -100, 10, 80)).toBeNull();
  });
});
