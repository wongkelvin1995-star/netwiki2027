import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const DIST = join(ROOT, 'dist');
export const SITE_URL = 'https://netwiki2027.wiki';
export const loadJSON = (rel) => JSON.parse(readFileSync(join(ROOT, rel), 'utf8'));
