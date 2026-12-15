import { describe, expect, it } from 'vitest';
import { BitReader } from '../../src/bit/reader.js';

describe('BitReader', () => {
  it('reads bits across byte boundaries', () => {
    const reader = new BitReader(
      Uint8Array.from([0b10110110, 0b01010011]),
    );

    expect(reader.readBits(3)).toBe(0b101);
    expect(reader.readBits(5)).toBe(0b10110);
    expect(reader.readBits(4)).toBe(0b0101);
  });

  it('throws when insufficient bits remain', () => {
    const reader = new BitReader(Uint8Array.from([0xff]));

    reader.readBits(8);

    expect(() => reader.readBits(1)).toThrow(RangeError);
  });
});
