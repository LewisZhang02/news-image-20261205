// The World in One Day — 5 December 2026 (make.fun news-image-20261205).
// Node 22, standard library only. The entry image is generated from index.html
// by render.mjs (headless Chromium) and committed beside this file as entry.png;
// at grade time this program copies it to /output/entry.png and checks it
// against the gate's limits (PNG or JPEG, at most 1 MiB, at most 1024x1024).
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const MAX_BYTES = 1_048_576;
const MAX_DIM = 1024;

const src = new URL('./entry.png', import.meta.url);
const dest = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png');
copyFileSync(src, dest);

const bytes = statSync(src).size;
const head = readFileSync(src).subarray(0, 64);
const size = pictureSize(head);
const problems: string[] = [];
if (bytes > MAX_BYTES) problems.push(`entry.png is ${bytes} bytes (max ${MAX_BYTES})`);
if (size === null) problems.push('entry.png is neither a PNG nor a JPEG');
else if (size.width > MAX_DIM || size.height > MAX_DIM)
  problems.push(`entry.png is ${size.width}x${size.height} (max ${MAX_DIM}x${MAX_DIM})`);
if (problems.length > 0) {
  console.error('gate would refuse this picture:');
  for (const p of problems) console.error('  ' + p);
} else {
  console.error(`entry.png ok: ${bytes} bytes, ${size!.width}x${size!.height}`);
}

/** Width/height from a PNG IHDR or a JPEG frame header, else null. */
function pictureSize(b: Uint8Array): { width: number; height: number } | null {
  const u16 = (at: number) => (b[at]! << 8) | b[at + 1]!;
  const u32 = (at: number) => ((b[at]! << 24) | (b[at + 1]! << 16) | (b[at + 2]! << 8) | b[at + 3]!) >>> 0;
  const pngSig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length >= 24 && pngSig.every((v, i) => b[i] === v) && String.fromCharCode(...b.subarray(12, 16)) === 'IHDR')
    return { width: u32(16), height: u32(20) };
  if (b.length < 3 || b[0] !== 0xff || b[1] !== 0xd8 || b[2] !== 0xff) return null;
  let at = 2;
  while (at + 9 <= b.length && b[at] === 0xff) {
    const m = b[at + 1]!;
    if (m === 0xff) { at += 1; continue; }
    if (m === 0x01 || (m >= 0xd0 && m <= 0xd8)) { at += 2; continue; }
    const len = u16(at + 2);
    const isFrame = m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc;
    if (isFrame) return { width: u16(at + 7), height: u16(at + 5) };
    if (len < 2) return null;
    at += 2 + len;
  }
  return null;
}
