import type { DocEntry } from '../../../types/docs.types';
import { TextTonesExample, TextVariantsExample } from './text.examples';

export const TEXT_ENTRY: DocEntry = {
  slug: 'text',
  title: 'Text',
  description:
    'Base for every text in the kit. Variants match the Figma text styles and tones use the AAA text tokens.',
  layer: 'atom',
  examples: [
    { title: 'Variants', Preview: TextVariantsExample },
    { title: 'Tones', Preview: TextTonesExample },
  ],
};
