import type { DocEntry } from '../../../types/docs.types';
import { SeparatorHorizontalExample, SeparatorVerticalExample } from './separator.examples';

export const SEPARATOR_ENTRY: DocEntry = {
  slug: 'separator',
  title: 'Separator',
  description: 'Divides content in a list or a row. It uses the border token at 1 px.',
  layer: 'atom',
  examples: [
    { title: 'Horizontal', Preview: SeparatorHorizontalExample },
    { title: 'Vertical', Preview: SeparatorVerticalExample },
  ],
};
