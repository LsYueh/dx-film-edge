
export enum Parity {
  Even = 'even',
  Odd = 'odd',
}

export function calculateParity(
  value: number,
  bitLength: number,
  parity: Parity = Parity.Even,
): 0 | 1 {
  if (!Number.isInteger(bitLength) || bitLength < 1 || bitLength > 32) {
    throw new RangeError('Bit length must be between 1 and 32.');
  }

  if (
    !Number.isSafeInteger(value) ||
    value < 0 ||
    value >= 2 ** bitLength
  ) {
    throw new RangeError(`Value does not fit in ${bitLength} bits.`);
  }

  let bits = value;
  let count = 0;

  while (bits > 0) {
    count += bits & 1;
    bits >>>= 1;
  }

  const isOdd = (count & 1) === 1;

  if (parity === Parity.Even) {
    return isOdd ? 1 : 0;
  }

  return isOdd ? 0 : 1;
}

export function verifyParity(
  value: number,
  bitLength: number,
  parityBit: 0 | 1,
  parity: Parity = Parity.Even,
): boolean {
  if (parityBit !== 0 && parityBit !== 1) {
    throw new RangeError('Parity bit must be 0 or 1.');
  }

  return calculateParity(value, bitLength, parity) === parityBit;
}
