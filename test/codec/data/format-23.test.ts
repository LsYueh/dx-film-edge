
import { describe, expect, it } from 'vitest';
import { decode23, encode23 } from '../../../src/codec/data/format-23.js';

describe('Format23', () => {
  describe('encode23', () => {
    it('encodes minimum values', () => {
      const result = encode23({
        productCode: 0,
        generationCode: 0,
      });

      expect(result).toEqual(Uint8Array.from([0xa8, 0x00, 0x0a]));
    });

    it('encodes maximum values', () => {
      const result = encode23({
        productCode: 127,
        generationCode: 15,
      });

      expect(result).toEqual(Uint8Array.from([0xab, 0xfb, 0xea]));
    });

    it.each([
      { productCode: -1, generationCode: 0 },
      { productCode: 128, generationCode: 0 },
      { productCode: 1.5, generationCode: 0 },
    ])('rejects invalid product code: $productCode', (value) => {
      expect(() => encode23(value)).toThrow(RangeError);
    });

    it.each([
      { productCode: 0, generationCode: -1 },
      { productCode: 0, generationCode: 16 },
      { productCode: 0, generationCode: 1.5 },
    ])('rejects invalid generation code: $generationCode', (value) => {
      expect(() => encode23(value)).toThrow(RangeError);
    });
  });

  describe('decode23', () => {
    it('decodes minimum values', () => {
      const result = decode23(Uint8Array.from([0xa8, 0x00, 0x0a]));

      expect(result).toEqual({
        productCode: 0,
        generationCode: 0,
      });
    });

    it('decodes maximum values', () => {
      const result = decode23(Uint8Array.from([0xab, 0xfb, 0xea]));

      expect(result).toEqual({
        productCode: 127,
        generationCode: 15,
      });
    });

    it.each([
      { productCode: 0, generationCode: 0 },
      { productCode: 1, generationCode: 0 },
      { productCode: 0, generationCode: 1 },
      { productCode: 63, generationCode: 7 },
      { productCode: 127, generationCode: 15 },
    ])('round-trips $productCode / $generationCode', (value) => {
      expect(decode23(encode23(value))).toEqual(value);
    });

    it('rejects invalid data length', () => {
      expect(() => decode23(new Uint8Array(1))).toThrow(RangeError);
      expect(() => decode23(new Uint8Array(2))).toThrow(RangeError);
      expect(() => decode23(new Uint8Array(4))).toThrow(RangeError);
    });

    it('rejects non-zero unassigned bit', () => {
      expect(() =>
        decode23(Uint8Array.from([0xa8, 0x04, 0x0a])),
      ).toThrow('Invalid unassigned bit (in Part 1).');
    });

    it('rejects invalid parity', () => {
      expect(() =>
        decode23(Uint8Array.from([0xa8, 0x00, 0x2a])),
      ).toThrow('Invalid parity.');
    });
  });
});
