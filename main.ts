// A tiny program for make.fun's "Prediction: Solana's Lowest Price in the Next 24 Hours" bounty (Node 22,
// standard library only): it writes one line — a prediction of SOL's lowest price in the next 24 hours —
// to /output/entry.txt and exits 0.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  'SOL dips to $57.50 in the next 24 hours as the week-long slide keeps sellers in control.';

// The gate only accepts 1-180 characters in a single line: fail loudly
// instead of submitting an invalid entry.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry.txt must be 1-180 characters, got ${LINE.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
