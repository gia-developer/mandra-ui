import path from 'node:path';

export const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');

export const ENTRIES_DIR = path.join(ROOT, 'features/docs/registry/entries');

export const OUTPUT_FILE = path.join(ROOT, 'features/docs/registry/generated/specimens.ts');

export const SPECIMEN_TAG = 'DocsSpecimen';

export const SPECIMEN_MODULE_PATTERN = /docs-specimen$/;

export const OUTPUT_HEADER = [
  "import type { DocSpecimenSource } from '../../types/docs.types';",
  '',
  'export const SPECIMENS: Record<string, Record<string, DocSpecimenSource[]>> = ',
].join('\n');
