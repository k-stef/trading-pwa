import {
  RISK_CONFIG,
  calculateMaxQuantity,
  calculatePositionSize,
  calculateRisk,
  calculateRiskAmount,
  calculateRiskPerUnit,
  calculateTotalFees,
  isHighRisk,
} from './riskCalculations';

describe('calculateMaxQuantity', () => {
  it('rounds down after subtracting the fees for entry and exit', () => {
    // risk amount 25, minus 2 fees = 23, risk per unit 5 -> 4.6 -> 4
    expect(calculateMaxQuantity(10000, 0.25, 100, 95)).toBe(4);
  });

  it('works for a stop-loss above the entry price (uses absolute distance)', () => {
    expect(calculateMaxQuantity(10000, 0.25, 95, 100)).toBe(4);
  });

  it('returns 0 when entry and stop-loss are equal', () => {
    expect(calculateMaxQuantity(10000, 0.25, 100, 100)).toBe(0);
  });

  it('returns 0 when the risk amount does not cover the fees', () => {
    // risk amount 1 EUR < 2 EUR fees
    expect(calculateMaxQuantity(100, 1, 100, 95)).toBe(0);
  });

  it('returns 0 when the risk amount exactly equals the fees', () => {
    // risk amount 2 EUR == 2 EUR fees
    expect(calculateMaxQuantity(200, 1, 100, 95)).toBe(0);
  });
});

describe('calculateRiskAmount (account risk)', () => {
  it('is account balance times risk percentage', () => {
    expect(calculateRiskAmount(10000, 0.25)).toBe(25);
    expect(calculateRiskAmount(5000, 2)).toBe(100);
  });
});

describe('calculateRiskPerUnit', () => {
  it('is the absolute distance between entry and stop-loss', () => {
    expect(calculateRiskPerUnit(100, 95)).toBe(5);
    expect(calculateRiskPerUnit(95, 100)).toBe(5);
  });
});

describe('calculateTotalFees', () => {
  it('is two transaction fees (entry and exit)', () => {
    expect(calculateTotalFees()).toBe(2 * RISK_CONFIG.transactionFee);
    expect(calculateTotalFees()).toBe(2);
  });
});

describe('calculatePositionSize', () => {
  it('is entry price times quantity', () => {
    expect(calculatePositionSize(100, 4)).toBe(400);
    expect(calculatePositionSize(100, 0)).toBe(0);
  });
});

describe('isHighRisk', () => {
  it('is false below the warning threshold', () => {
    expect(isHighRisk(0.49)).toBe(false);
  });

  it('is true at and above the warning threshold', () => {
    expect(isHighRisk(RISK_CONFIG.riskWarningThreshold)).toBe(true);
    expect(isHighRisk(3)).toBe(true);
  });
});

describe('calculateRisk', () => {
  it('combines all metrics for a normal trade', () => {
    expect(calculateRisk(10000, 0.25, 100, 95)).toEqual({
      maxQuantity: 4,
      riskAmount: 25,
      riskPerUnit: 5,
      totalFees: 2,
      positionSize: 400,
      isHighRisk: false,
    });
  });

  it('flags high risk and still calculates', () => {
    const result = calculateRisk(10000, 1, 100, 95);
    expect(result.isHighRisk).toBe(true);
    // 100 - 2 = 98, / 5 = 19.6 -> 19
    expect(result.maxQuantity).toBe(19);
    expect(result.positionSize).toBe(1900);
  });

  it('returns a zero position when entry equals stop-loss', () => {
    const result = calculateRisk(10000, 0.25, 100, 100);
    expect(result.maxQuantity).toBe(0);
    expect(result.positionSize).toBe(0);
    expect(result.riskPerUnit).toBe(0);
  });
});
