import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { LINE } from './excuse.ts';

const MIN_CHARS = 1;
const MAX_CHARS = 280;

function check(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(`length outside ${MIN_CHARS}-${MAX_CHARS}: ${text.length}`);
  }
  if (!text.trim()) {
    throw new Error('only white space');
  }
}

const line = LINE;
check(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const file = `${outDir}/entry.txt`;
mkdirSync(dirname(file), { recursive: true });
writeFileSync(file, `${line}\n`, 'utf8');

const back = readFileSync(file, 'utf8').replace(/\n$/, '');
check(back);
if (back !== line) {
  throw new Error('read-back mismatch');
}

console.log(`wrote ${back.length} chars to ${file}`);
console.log(`sha256 ${createHash('sha256').update(back).digest('hex')}`);