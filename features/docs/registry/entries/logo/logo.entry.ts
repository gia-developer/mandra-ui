import type { DocEntry } from '../../../types/docs.types';
import { LogoSizesExample } from './logo.examples';

export const LOGO_ENTRY: DocEntry = {
  slug: 'logo',
  title: 'Logo',
  description:
    'The orb with the Mandra UI wordmark. On a fixed surface, such as the virtual card, change the wordmark color with textClassName.',
  layer: 'atom',
  examples: [{ title: 'Sizes', Preview: LogoSizesExample }],
};
