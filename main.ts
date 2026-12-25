// Only One Running On Empty
// Bounty: u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255
// A status report from the mug: plant watered, laptop charged,
// mug still dry on day four of purely decorative service.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const text =
  '3:01 PM. Day 4 of being decorative. The plant got water, your laptop got charged, and I, a mug, am somehow the only one running on empty.';

const LIMIT = 160;
if ([...text].length > LIMIT || text.includes('\n')) {
  throw new Error(`text is ${[...text].length} chars; the brief allows ${LIMIT}, one line`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), text, 'utf8');
