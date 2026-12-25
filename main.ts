// Only One Running On Empty — entry for u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255.
// The mug files a status report: everyone else got refilled.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = '3:01 PM. Day 4 of being decorative. The plant got water, your laptop got charged, and I, a mug, am somehow the only one running on empty.';

const cap = 160;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
