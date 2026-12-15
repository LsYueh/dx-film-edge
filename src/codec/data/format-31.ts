import { BitReader } from '../../bit/reader.js';
import { BitWriter } from '../../bit/writer.js';
import {
  readEntry,
  readExit,
  writeEntry,
  writeExit,
} from './entry-exit.js';
import {
  decodeFrameNumber,
  encodeFrameNumber,
} from './frame-number.js';
import {
  readProductIdentification,
  writeProductIdentification,
  type DxFilmEdge23,
} from './format-23.js';
import {
  calculateParity,
  verifyParity,
} from './parity.js';

export interface DxFilmEdge31 extends DxFilmEdge23 {
  frameNumber: number;
  halfFrame: boolean;
}

const FRAME_NUMBER_BITS = 7;

export function encode31(value: DxFilmEdge31): Uint8Array {
  const frameNumber = encodeFrameNumber(
    value.frameNumber,
    value.halfFrame,
  );

  const writer = new BitWriter();

  writeEntry(writer);

  writeProductIdentification(writer, value);

  writer.writeBits(frameNumber, FRAME_NUMBER_BITS);
  writer.writeBits(0, 1);

  const parityValue =
    (value.productCode << 11) |
    (value.generationCode << 7) |
    frameNumber;

  writer.writeBits(calculateParity(parityValue, 18), 1);

  writeExit(writer);

  return writer.toUint8Array();
}

export function decode31(data: Uint8Array): DxFilmEdge31 {
  if (data.length !== 4) {
    throw new RangeError('Expected 4 bytes of DX data track.');
  }

  const reader = new BitReader(data);

  readEntry(reader);

  const identification = readProductIdentification(reader);
  const frameNumberValue = reader.readBits(FRAME_NUMBER_BITS);
  const unassigned = reader.readBits(1);
  const parity = reader.readBits(1);

  if (unassigned !== 0) {
    throw new Error('Invalid unassigned bit (after FN).');
  }

  const parityValue =
    (identification.productCode << 11) |
    (identification.generationCode << 7) |
    frameNumberValue;

  if (!verifyParity(parityValue, 18, parity as 0 | 1)) {
    throw new Error('Invalid parity.');
  }

  readExit(reader);

  if (reader.readBits(1) !== 0) {
    throw new Error('Invalid padding bits.');
  }

  const frameNumber = decodeFrameNumber(frameNumberValue);

  return {
    ...identification,
    ...frameNumber,
  };
}
