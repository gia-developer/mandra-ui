import type { DocEntry } from '../../../types/docs.types';
import { BackdropScreenExample, BackdropPostExample } from './backdrop.examples';

export const BACKDROP_ENTRY: DocEntry = {
  slug: 'backdrop',
  title: 'Backdrop',
  description: 'Background with the violet and indigo glow of the kit. Content goes on top of it.',
  layer: 'atom',
  examples: [
    { title: 'Screen', Preview: BackdropScreenExample },
    { title: 'Post', Preview: BackdropPostExample },
  ],
};
