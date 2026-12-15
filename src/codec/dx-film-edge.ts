import {
  encode23,
  decode23,
  type DxFilmEdge23,
} from './data/format-23.js';

import {
  encode31,
  decode31,
  type DxFilmEdge31,
} from './data/format-31.js';

export class DxFilmEdgeCodec {
  static encode23(value: DxFilmEdge23): Uint8Array {
    return encode23(value);
  }

  static decode23(data: Uint8Array): DxFilmEdge23 {
    return decode23(data);
  }

  static encode31(value: DxFilmEdge31): Uint8Array {
    return encode31(value);
  }

  static decode31(data: Uint8Array): DxFilmEdge31 {
    return decode31(data);
  }
}
