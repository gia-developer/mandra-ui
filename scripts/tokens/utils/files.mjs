import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

import { ROOT } from '../constants.mjs';

export const readJson = (path) => JSON.parse(readFileSync(resolve(ROOT, path), 'utf8'));

export const writeFile = (path, content) => {
  const target = resolve(ROOT, path);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, content);
};
