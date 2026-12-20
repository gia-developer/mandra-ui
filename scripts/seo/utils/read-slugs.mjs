import fs from 'node:fs';

export const readSlugs = (dir) =>
  fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((item) => item.isDirectory())
    .map((item) => item.name)
    .sort();
