import { formatCurrency, formatPercentage, formatQuantity } from './formatters';

describe('formatCurrency', () => {
  it('uses two decimals with a dot and a trailing euro sign by default', () => {
    expect(formatCurrency(1234.5)).toBe('1234.50 €');
  });

  it('supports a custom number of decimals', () => {
    expect(formatCurrency(3.14159, 3)).toBe('3.142 €');
    expect(formatCurrency(10, 0)).toBe('10 €');
  });
});

describe('formatPercentage', () => {
  it('uses two decimals and a trailing percent sign by default', () => {
    expect(formatPercentage(2.5)).toBe('2.50 %');
  });

  it('supports a custom number of decimals', () => {
    expect(formatPercentage(0.255, 1)).toBe('0.3 %');
  });
});

describe('formatQuantity', () => {
  it('formats with the German thousands separator', () => {
    expect(formatQuantity(1234)).toBe('1.234');
    expect(formatQuantity(12)).toBe('12');
  });
});
