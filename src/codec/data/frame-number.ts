export interface FrameNumber {
  frameNumber: number;
  halfFrame: boolean;
}

const FRAME_NUMBER_BITS = 6;
const FRAME_NUMBER_MAX = (1 << FRAME_NUMBER_BITS) - 1;

export function encodeFrameNumber(
  frameNumber: number,
  halfFrame: boolean,
): number {
  if (
    !Number.isInteger(frameNumber) ||
    frameNumber < 0 ||
    frameNumber > FRAME_NUMBER_MAX
  ) {
    throw new RangeError(
      `Frame number must be between 0 and ${FRAME_NUMBER_MAX}.`,
    );
  }

  const halfFrameBit = halfFrame ? 1 : 0;

  return (frameNumber << 1) | halfFrameBit;
}

export function decodeFrameNumber(value: number): FrameNumber {
  if (!Number.isInteger(value) || value < 0 || value > 0b1111111) {
    throw new RangeError('Frame number data must be a 7-bit value.');
  }

  return {
    frameNumber: value >> 1,
    halfFrame: (value & 1) === 1,
  };
}
