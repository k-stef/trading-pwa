import { validateRiskManagerInputs } from './riskValidation';

describe('validateRiskManagerInputs', () => {
  it('accepts valid inputs', () => {
    expect(validateRiskManagerInputs('10000', '0.25', '100', '95')).toEqual({ isValid: true });
  });

  it('accepts the risk range boundaries 0.1 and 3', () => {
    expect(validateRiskManagerInputs('10000', '0.1', '100', '95').isValid).toBe(true);
    expect(validateRiskManagerInputs('10000', '3', '100', '95').isValid).toBe(true);
  });

  it('rejects non-numeric input', () => {
    expect(validateRiskManagerInputs('abc', '0.25', '100', '95')).toEqual({
      isValid: false,
      error: 'All fields must contain valid numbers',
    });
    expect(validateRiskManagerInputs('10000', '0.25', '', '95').isValid).toBe(false);
  });

  it('rejects an account balance of 0 or less', () => {
    expect(validateRiskManagerInputs('0', '0.25', '100', '95')).toEqual({
      isValid: false,
      error: 'Account balance must be greater than 0',
    });
    expect(validateRiskManagerInputs('-5', '0.25', '100', '95').isValid).toBe(false);
  });

  it('rejects a risk percentage outside 0.1 to 3', () => {
    expect(validateRiskManagerInputs('10000', '0.05', '100', '95')).toEqual({
      isValid: false,
      error: 'Risk must be between 0.1% and 3%',
    });
    expect(validateRiskManagerInputs('10000', '3.5', '100', '95').isValid).toBe(false);
  });

  it('rejects an entry price of 0 or less', () => {
    expect(validateRiskManagerInputs('10000', '0.25', '0', '95')).toEqual({
      isValid: false,
      error: 'Entry price must be greater than 0',
    });
  });

  it('rejects a stop-loss price of 0 or less', () => {
    expect(validateRiskManagerInputs('10000', '0.25', '100', '0')).toEqual({
      isValid: false,
      error: 'Stop-loss price must be greater than 0',
    });
  });

  it('rejects equal entry and stop-loss', () => {
    expect(validateRiskManagerInputs('10000', '0.25', '100', '100')).toEqual({
      isValid: false,
      error: 'Entry price and stop-loss must be different',
    });
  });
});
