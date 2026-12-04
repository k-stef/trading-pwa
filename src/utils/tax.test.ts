import { applyTax } from './tax';

describe('applyTax', () => {
  it('keeps 75 percent (25 percent tax)', () => {
    expect(applyTax(8)).toBe(6);
  });

  it('applies the factor to negative values too (current behavior, see TODO #12)', () => {
    expect(applyTax(-8)).toBe(-6);
  });
});
