import { describe, expect, it } from 'vitest';

import {
  DxFilmEdgeCodec,
  createClockTrack,
  type DxFilmEdge23,
  type DxFilmEdge31,
} from '../src/index.js';

describe('Public API', () => {
  it('encodes and decodes 23-cell data', () => {
    const value: DxFilmEdge23 = {
      productCode: 10,
      generationCode: 5,
    };

    const encoded = DxFilmEdgeCodec.encode23(value);
    const decoded = DxFilmEdgeCodec.decode23(encoded);

    expect(decoded).toEqual(value);
  });

  it('encodes and decodes 31-cell data', () => {
    const value: DxFilmEdge31 = {
      productCode: 10,
      generationCode: 5,
      frameNumber: 24,
      halfFrame: true,
    };

    const encoded = DxFilmEdgeCodec.encode31(value);
    const decoded = DxFilmEdgeCodec.decode31(encoded);

    expect(decoded).toEqual(value);
  });

  it('creates clock track', () => {
    const clock23 = createClockTrack(23);
    const clock31 = createClockTrack(31);

    expect(clock23).toBeInstanceOf(Uint8Array);
    expect(clock23).toHaveLength(3);
    expect(clock23).toEqual(
      Uint8Array.from([0b11111010, 0b10101010, 0b10101110]),
    );

    expect(clock31).toBeInstanceOf(Uint8Array);
    expect(clock31).toHaveLength(4);
    expect(clock31).toEqual(
      Uint8Array.from([
        0b11111010,
        0b10101010,
        0b10101010,
        0b10101110,
      ]),
    );
  });
});
