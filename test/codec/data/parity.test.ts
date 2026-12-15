import { describe, expect, it } from 'vitest';
import {
  calculateParity,
  Parity,
  verifyParity,
} from '../../../src/codec/data/parity.js';

describe('Parity', () => {
  it('calculates even parity', () => {
    expect(calculateParity(0b0000, 4)).toBe(0);
    expect(calculateParity(0b0001, 4)).toBe(1);
    expect(calculateParity(0b0011, 4)).toBe(0);
    expect(calculateParity(0b0111, 4)).toBe(1);
  });

  it('calculates odd parity', () => {
    expect(calculateParity(0b0000, 4, Parity.Odd)).toBe(1);
    expect(calculateParity(0b0001, 4, Parity.Odd)).toBe(0);
    expect(calculateParity(0b0011, 4, Parity.Odd)).toBe(1);
  });

  it('verifies parity', () => {
    expect(verifyParity(0b0011, 4, 0)).toBe(true);
    expect(verifyParity(0b0011, 4, 1)).toBe(false);
  });

  it('rejects invalid values', () => {
    expect(() => calculateParity(16, 4)).toThrow(RangeError);
    expect(() => calculateParity(0, 0)).toThrow(RangeError);
  });
});
