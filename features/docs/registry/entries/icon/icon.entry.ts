import type { DocEntry } from '../../../types/docs.types';
import { IconSizesExample, IconTonesExample } from './icon.examples';

export const ICON_ENTRY: DocEntry = {
  slug: 'icon',
  title: 'Icon',
  description:
    'Lucide icons with the kit sizes and a stroke of 2. Color comes from the text tones.',
  layer: 'atom',
  examples: [
    { title: 'Sizes', Preview: IconSizesExample },
    { title: 'Tones', Preview: IconTonesExample },
  ],
};
