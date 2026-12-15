# DX Film Edge

A lightweight TypeScript library for encoding and decoding DX Film Edge data.

## Features

- Encode and decode 23-cell DX Film Edge data.
- Encode and decode 31-cell DX Film Edge data.
- Generate Clock Track bit patterns.
- Pure TypeScript implementation.
- Uses `Uint8Array` for binary data.

## Requirements

- Node.js 20 or later.

## Installation

```bash
npm install dx-film-edge
```

## Usage

### 23-cell format

```typescript
import { DxFilmEdgeCodec } from 'dx-film-edge';

const value = {
  productCode: 10,
  generationCode: 5,
};

const encoded = DxFilmEdgeCodec.encode23(value);
const decoded = DxFilmEdgeCodec.decode23(encoded);

console.log(encoded);
console.log(decoded);
```

### 31-cell format

```typescript
import { DxFilmEdgeCodec } from 'dx-film-edge';

const value = {
  productCode: 10,
  generationCode: 5,
  frameNumber: 24,
  halfFrame: true,
};

const encoded = DxFilmEdgeCodec.encode31(value);
const decoded = DxFilmEdgeCodec.decode31(encoded);

console.log(encoded);
console.log(decoded);
```

### Clock Track

```typescript
import { createClockTrack } from 'dx-film-edge';

const clock23 = createClockTrack(23);
const clock31 = createClockTrack(31);

console.log(clock23);
console.log(clock31);
```

Clock Track data is returned as a packed `Uint8Array`.

### 31-cell Visualization
![DX film edge barcode](/docs/DxFilmEdge.png)

## Development

```bash
npm install
npm run typecheck
npm test
```
