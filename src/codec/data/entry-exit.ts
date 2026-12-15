
import { BitReader } from '../../bit/reader.js';
import { BitWriter } from '../../bit/writer.js';

const ENTRY_PATTERN = 0b101010;
const ENTRY_BITS = 6;

const EXIT_PATTERN = 0b0101;
const EXIT_BITS = 4;

export function writeEntry(writer: BitWriter): void {
  writer.writeBits(ENTRY_PATTERN, ENTRY_BITS);
}

export function readEntry(reader: BitReader): void {
  const value = reader.readBits(ENTRY_BITS);

  if (value !== ENTRY_PATTERN) {
    throw new Error('Invalid entry pattern.');
  }
}

export function writeExit(writer: BitWriter): void {
  writer.writeBits(EXIT_PATTERN, EXIT_BITS);
}

export function readExit(reader: BitReader): void {
  const value = reader.readBits(EXIT_BITS);

  if (value !== EXIT_PATTERN) {
    throw new Error('Invalid exit pattern.');
  }
}
