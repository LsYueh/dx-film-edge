import { describe, expect, it } from 'vitest';

import { createClockTrack } from '../../../src/codec/clock/clock-track.js';

describe('ClockTrack', () => {
  describe('createClockTrack', () => {
    it('creates 23-cell clock track', () => {
      const result = createClockTrack(23);

      expect(result).toBeInstanceOf(Uint8Array);
      expect(result).toHaveLength(3);
      expect(result).toEqual(
        Uint8Array.from([0b11111010, 0b10101010, 0b10101110]),
      );
    });

    it('creates 31-cell clock track', () => {
      const result = createClockTrack(31);

      expect(result).toBeInstanceOf(Uint8Array);
      expect(result).toHaveLength(4);
      expect(result).toEqual(
        Uint8Array.from([0b11111010, 0b10101010, 0b10101010, 0b10101110]),
      );
    });

    it('returns independent data', () => {
      const first = createClockTrack(23);
      const second = createClockTrack(23);

      first[0] = 0;

      expect(second[0]).toBe(0b11111010);
    });

    it('pads remaining bits with zeros', () => {
      const result = createClockTrack(23);

      expect(result[2] & 0b00000001).toBe(0);
    });
  });
});
