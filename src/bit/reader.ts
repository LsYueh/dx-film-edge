export class BitReader {
  private offset = 0;

  constructor(private readonly data: Uint8Array) {}

  get remaining(): number {
    return this.data.length * 8 - this.offset;
  }

  readBits(length: number): number {
    if (!Number.isInteger(length) || length < 1 || length > 32) {
      throw new RangeError('Bit length must be between 1 and 32.');
    }

    if (length > this.remaining) {
      throw new RangeError('Not enough bits remaining.');
    }

    let value = 0;

    for (let i = 0; i < length; i++) {
      const byteIndex = this.offset >> 3;
      const bitIndex = 7 - (this.offset & 7);
      const bit = (this.data[byteIndex] >> bitIndex) & 1;

      value = value * 2 + bit;
      this.offset++;
    }

    return value;
  }
}
