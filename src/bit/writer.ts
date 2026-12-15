
export class BitWriter {
  private readonly bytes: number[] = [];
  private offset = 0;

  get length(): number {
    return this.offset;
  }

  writeBits(value: number, length: number): void {
    if (!Number.isInteger(length) || length < 1 || length > 32) {
      throw new RangeError('Bit length must be between 1 and 32.');
    }

    if (!Number.isSafeInteger(value) || value < 0 || value >= 2 ** length) {
      throw new RangeError(`Value does not fit in ${length} bits.`);
    }

    for (let i = length - 1; i >= 0; i--) {
      const bit = (value >> i) & 1;
      const byteIndex = this.offset >> 3;
      const bitIndex = 7 - (this.offset & 7);

      if (this.bytes[byteIndex] === undefined) {
        this.bytes[byteIndex] = 0;
      }

      this.bytes[byteIndex] |= bit << bitIndex;
      this.offset++;
    }
  }

  toUint8Array(): Uint8Array {
    return Uint8Array.from(this.bytes);
  }
}
