import { describe, expect, it } from 'vitest';
import { decode31, encode31 } from '../../../src/codec/data/format-31.js';

describe('Format31', () => {
  describe('encode31', () => {
    it('encodes minimum values', () => {
      const result = encode31({
        productCode: 0,
        generationCode: 0,
        frameNumber: 0,
        halfFrame: false,
      });

      expect(result).toEqual(
        Uint8Array.from([0xa8, 0x00, 0x00, 0x0a]),
      );
    });

    it('encodes maximum values', () => {
      const result = encode31({
        productCode: 127,
        generationCode: 15,
        frameNumber: 63,
        halfFrame: true,
      });

      expect(result).toEqual(
        Uint8Array.from([0xab, 0xfb, 0xff, 0x8a]),
      );
    });

    it('encodes a whole frame', () => {
      const result = encode31({
        productCode: 95,
        generationCode: 14,
        frameNumber: 5,
        halfFrame: false,
      });

      expect(decode31(result)).toEqual({
        productCode: 95,
        generationCode: 14,
        frameNumber: 5,
        halfFrame: false,
      });
    });

    it('encodes a half frame', () => {
      const result = encode31({
        productCode: 95,
        generationCode: 14,
        frameNumber: 5,
        halfFrame: true,
      });

      expect(decode31(result)).toEqual({
        productCode: 95,
        generationCode: 14,
        frameNumber: 5,
        halfFrame: true,
      });
    });

    it('rejects invalid frame numbers', () => {
      expect(() =>
        encode31({
          productCode: 1,
          generationCode: 1,
          frameNumber: -1,
          halfFrame: false,
        }),
      ).toThrow(RangeError);

      expect(() =>
        encode31({
          productCode: 1,
          generationCode: 1,
          frameNumber: 64,
          halfFrame: false,
        }),
      ).toThrow(RangeError);
    });
  });

  describe('decode31', () => {
    it('decodes minimum values', () => {
      expect(
        decode31(Uint8Array.from([0xa8, 0x00, 0x00, 0x0a])),
      ).toEqual({
        productCode: 0,
        generationCode: 0,
        frameNumber: 0,
        halfFrame: false,
      });
    });

    it('decodes maximum values', () => {
      expect(
        decode31(Uint8Array.from([0xab, 0xfb, 0xff, 0x8a])),
      ).toEqual({
        productCode: 127,
        generationCode: 15,
        frameNumber: 63,
        halfFrame: true,
      });
    });

    it('rejects invalid data length', () => {
      expect(() => decode31(new Uint8Array(1))).toThrow(RangeError);
      expect(() => decode31(new Uint8Array(3))).toThrow(RangeError);
      expect(() => decode31(new Uint8Array(5))).toThrow(RangeError);
    });

    it('rejects non-zero unassigned bit', () => {
      expect(() =>
        decode31(Uint8Array.from([0xa8, 0x00, 0x00, 0x4a])),
      ).toThrow('Invalid unassigned bit (after FN).');
    });

    it('rejects invalid parity', () => {
      expect(() =>
        decode31(Uint8Array.from([0xa8, 0x00, 0x00, 0x2a])),
      ).toThrow('Invalid parity.');
    });

    it('rejects non-zero padding bits', () => {
      expect(() =>
        decode31(Uint8Array.from([0xa8, 0x00, 0x00, 0x0b])),
      ).toThrow('Invalid padding bits.');
    });
  });
});
