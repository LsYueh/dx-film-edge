
import { BitReader } from '../../bit/reader.js';
import { BitWriter } from '../../bit/writer.js';
import {
  readEntry,
  readExit,
  writeEntry,
  writeExit,
} from './entry-exit.js';
import {
  calculateParity,
  verifyParity,
} from './parity.js';

export interface DxFilmEdge23 {
  productCode: number;
  generationCode: number;
}

const PRODUCT_CODE_BITS = 7;
const GENERATION_CODE_BITS = 4;

const PRODUCT_CODE_MAX = (1 << PRODUCT_CODE_BITS) - 1;
const GENERATION_CODE_MAX = (1 << GENERATION_CODE_BITS) - 1;

export function encode23(value: DxFilmEdge23): Uint8Array {
  validate(value);

  const writer = new BitWriter();

  writeEntry(writer);
  writeProductIdentification(writer, value);

  const payload =
    (value.productCode << GENERATION_CODE_BITS) |
    value.generationCode;

  writer.writeBits(calculateParity(payload, 12), 1);
  writeExit(writer);

  return writer.toUint8Array();
}

export function decode23(data: Uint8Array): DxFilmEdge23 {
  if (data.length !== 3) {
    throw new RangeError('Expected 3 bytes of DX data track.');
  }

  const reader = new BitReader(data);

  readEntry(reader);

  const { productCode, generationCode } = readProductIdentification(reader);
  const parity = reader.readBits(1);

  const payload = (productCode << GENERATION_CODE_BITS) | generationCode;

  if (!verifyParity(payload, 12, parity as 0 | 1)) {
    throw new Error('Invalid parity.');
  }

  readExit(reader);

  if (reader.readBits(1) !== 0) {
    throw new Error('Invalid padding bits.');
  }

  return {
    productCode,
    generationCode,
  };
}

function validate(value: DxFilmEdge23): void {
  if (
    !Number.isInteger(value.productCode) ||
    value.productCode < 0 ||
    value.productCode > PRODUCT_CODE_MAX
  ) {
    throw new RangeError('Invalid product code.');
  }

  if (
    !Number.isInteger(value.generationCode) ||
    value.generationCode < 0 ||
    value.generationCode > GENERATION_CODE_MAX
  ) {
    throw new RangeError('Invalid generation code.');
  }
}

export function writeProductIdentification(
  writer: BitWriter,
  value: DxFilmEdge23,
): void {
  validate(value);

  writer.writeBits(value.productCode, PRODUCT_CODE_BITS);
  writer.writeBits(0, 1);
  writer.writeBits(value.generationCode, GENERATION_CODE_BITS);
}

export function readProductIdentification(
  reader: BitReader,
): DxFilmEdge23 {
  const productCode = reader.readBits(PRODUCT_CODE_BITS);
  const unassigned = reader.readBits(1);
  const generationCode = reader.readBits(GENERATION_CODE_BITS);

  if (unassigned !== 0) {
    throw new Error('Invalid unassigned bit (in Part 1).');
  }

  return { productCode, generationCode };
}
