const MARK = '█';
const FILM_BASE = ' ';

export function printDxFilmEdge(
  data: Uint8Array,
  cells: 23 | 31,
): string {
  const expectedBytes = Math.ceil(cells / 8);

  if (data.length !== expectedBytes) {
    throw new RangeError(
      `Expected ${expectedBytes} bytes for ${cells}-cell data.`,
    );
  }

  const groups: string[] = [];


  for (let i = 0; i < cells; i += 8) {
    const end = Math.min(i + 8, cells);
    let group = '';

    for (let j = i; j < end; j++) {
      const byteIndex = j >> 3;
      const bitIndex = 7 - (j & 7);
      const bit = (data[byteIndex] >> bitIndex) & 1;

      group += bit ? MARK : FILM_BASE;
    }

    groups.push(group);
  }

  return groups.join('');
}
