import { describe, expect, it } from 'vitest';
import { BitWriter } from '../../src/bit/writer.js';

describe('BitWriter', () => {
  it('writes bits across byte boundaries', () => {
    const writer = new BitWriter();

    writer.writeBits(0b101, 3);
    writer.writeBits(0b10110, 5);
    writer.writeBits(0b0101, 4);

    expect(writer.toUint8Array()).toEqual(
      Uint8Array.from([0b10110110, 0b01010000]),
    );
  });

  it('throws when value does not fit', () => {
    const writer = new BitWriter();

    expect(() => writer.writeBits(8, 3)).toThrow(RangeError);
  });
});
