import type { DocEntry } from '../../../types/docs.types';
import { ProgressValuesExample, ProgressVariantsExample } from './progress.examples';

export const PROGRESS_ENTRY: DocEntry = {
  slug: 'progress',
  title: 'Progress',
  description: 'Shows how much of a task or a limit is done, from 0 to 100.',
  layer: 'atom',
  examples: [
    { title: 'Values', Preview: ProgressValuesExample },
    { title: 'Variants', Preview: ProgressVariantsExample },
  ],
};
