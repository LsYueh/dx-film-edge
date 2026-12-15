import { BitWriter } from '../../bit/writer.js';

/**
 * DX Film Edge Clock Track.
 *
 * 1 = exposed (bar)
 * 0 = unexposed (space)
 */

const CLOCK_TRACK_23 = [
  1, 1, 1, 1, 1, 0, // 1-6
  1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, // 7 - 19
  0, 1, 1, 1, // 20 - 23
] as const;

const CLOCK_TRACK_31 = [
  1, 1, 1, 1, 1, 0, // 1-6
  1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, // 7 - 27
  0, 1, 1, 1, // 28 - 31
] as const;

function packBits(bits: readonly number[]): Uint8Array {
  const writer = new BitWriter();

  for (const bit of bits) {
    writer.writeBits(bit, 1);
  }

  return writer.toUint8Array();
}

const CLOCK_TRACK_23_DATA = packBits(CLOCK_TRACK_23);
const CLOCK_TRACK_31_DATA = packBits(CLOCK_TRACK_31);

export function createClockTrack(format: 23 | 31): Uint8Array {
  return (format === 23
    ? CLOCK_TRACK_23_DATA
    : CLOCK_TRACK_31_DATA
  ).slice();
}
