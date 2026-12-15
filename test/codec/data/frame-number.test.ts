import { describe, expect, it } from 'vitest';
import {
  decodeFrameNumber,
  encodeFrameNumber,
} from '../../../src/codec/data/frame-number.js';

describe('FrameNumber', () => {
  it('encodes frame number and half-frame', () => {
    expect(encodeFrameNumber(0, false)).toBe(0b0000000);
    expect(encodeFrameNumber(1, false)).toBe(0b0000010);
    expect(encodeFrameNumber(1, true)).toBe(0b0000011);
    expect(encodeFrameNumber(63, true)).toBe(0b1111111);
  });

  it('decodes frame number and half-frame', () => {
    expect(decodeFrameNumber(0b0000000)).toEqual({
      frameNumber: 0,
      halfFrame: false,
    });

    expect(decodeFrameNumber(0b0000011)).toEqual({
      frameNumber: 1,
      halfFrame: true,
    });

    expect(decodeFrameNumber(0b1111111)).toEqual({
      frameNumber: 63,
      halfFrame: true,
    });
  });

  it('rejects invalid frame numbers', () => {
    expect(() => encodeFrameNumber(-1, false)).toThrow(RangeError);
    expect(() => encodeFrameNumber(64, false)).toThrow(RangeError);
    expect(() => encodeFrameNumber(1.5, false)).toThrow(RangeError);
  });

  it('rejects invalid encoded values', () => {
    expect(() => decodeFrameNumber(-1)).toThrow(RangeError);
    expect(() => decodeFrameNumber(128)).toThrow(RangeError);
  });
});
