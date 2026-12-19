import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '..', 'public', 'icons');
fs.mkdirSync(outDir, { recursive: true });

// Precompute CRC32 table
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0; // filter None
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([signature, chunk('IHDR', ihdr), chunk('IDAT', idat), chunk('IEND', Buffer.alloc(0))]);
}

function pointInPolygon(px, py, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect = yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-12) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function roundedRectDist(px, py, half, radius) {
  const dx = Math.abs(px) - (half - radius);
  const dy = Math.abs(py) - (half - radius);
  const outside = Math.hypot(Math.max(dx, 0), Math.max(dy, 0));
  const inside = Math.min(Math.max(dx, dy), 0);
  return outside + inside - radius;
}

function renderIcon(size, maskable) {
  const rgba = Buffer.alloc(size * size * 4);
  // Normalized coordinates in [-1, 1]
  const scale = maskable ? 0.66 : 0.92;
  const boltPoly = [
    [0.14, -0.66],
    [-0.44, 0.1],
    [-0.04, 0.1],
    [-0.16, 0.66],
    [0.44, -0.1],
    [0.04, -0.1],
  ].map(([x, y]) => [x * scale, y * scale]);

  const ringRadius = 0.72 * scale;
  const ringHalfWidth = 0.042 * scale;
  const ss = 2; // 2x2 supersampling for crisp edges

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let accR = 0;
      let accG = 0;
      let accB = 0;
      let accA = 0;

      for (let sy = 0; sy < ss; sy++) {
        for (let sx = 0; sx < ss; sx++) {
          const u = ((x + (sx + 0.5) / ss) / size) * 2 - 1;
          const v = ((y + (sy + 0.5) / ss) / size) * 2 - 1;

          // Gradient slate background
          const grad = Math.max(0, Math.min(1, (u + v + 2) / 4));
          let r = 15 + grad * 15;
          let g = 23 + grad * 18;
          let b = 42 + grad * 22;
          let a = 255;

          if (!maskable) {
            const dist = roundedRectDist(u, v, 1.0, 0.42);
            if (dist > 0.008) {
              a = 0;
            }
          }

          if (a > 0) {
            // Subtle cyan outer glow ring
            const dRing = Math.abs(Math.hypot(u, v) - ringRadius);
            if (dRing < ringHalfWidth * 2.2) {
              const glow = Math.max(0, 1 - dRing / (ringHalfWidth * 2.2));
              const alphaGlow = dRing <= ringHalfWidth ? 0.92 : glow * 0.25;
              r = r * (1 - alphaGlow) + 56 * alphaGlow;
              g = g * (1 - alphaGlow) + 189 * alphaGlow;
              b = b * (1 - alphaGlow) + 248 * alphaGlow;
            }

            // Lightning bolt
            if (pointInPolygon(u, v, boltPoly)) {
              const bt = Math.max(0, Math.min(1, (v / scale + 0.66) / 1.32));
              // #fde047 -> #f59e0b -> #ea580c
              if (bt < 0.55) {
                const k = bt / 0.55;
                r = 253 + (245 - 253) * k;
                g = 224 + (158 - 224) * k;
                b = 71 + (11 - 71) * k;
              } else {
                const k = (bt - 0.55) / 0.45;
                r = 245 + (234 - 245) * k;
                g = 158 + (88 - 158) * k;
                b = 11 + (12 - 11) * k;
              }
            }
          }

          accR += r * (a / 255);
          accG += g * (a / 255);
          accB += b * (a / 255);
          accA += a;
        }
      }

      const samples = ss * ss;
      const outA = Math.round(accA / samples);
      const idx = (y * size + x) * 4;
      if (outA > 0) {
        const inv = 255 / accA;
        rgba[idx] = Math.min(255, Math.round(accR * inv));
        rgba[idx + 1] = Math.min(255, Math.round(accG * inv));
        rgba[idx + 2] = Math.min(255, Math.round(accB * inv));
        rgba[idx + 3] = outA;
      } else {
        rgba[idx] = 0;
        rgba[idx + 1] = 0;
        rgba[idx + 2] = 0;
        rgba[idx + 3] = 0;
      }
    }
  }

  return encodePng(size, size, rgba);
}

const targets = [
  { name: 'apple-touch-icon-180.png', size: 180, maskable: true },
  { name: 'icon-192.png', size: 192, maskable: false },
  { name: 'icon-512.png', size: 512, maskable: false },
  { name: 'icon-maskable-512.png', size: 512, maskable: true },
];

for (const t of targets) {
  const buf = renderIcon(t.size, t.maskable);
  const filePath = path.join(outDir, t.name);
  fs.writeFileSync(filePath, buf);
  console.log(`Generated ${t.name} (${t.size}x${t.size}, ${buf.length} bytes)`);
}
