import type { DocEntry } from '../../../types/docs.types';
import { OrbSizesExample } from './orb.examples';

export const ORB_ENTRY: DocEntry = {
  slug: 'orb',
  title: 'Orb',
  description:
    'The agent orb with its indigo glow. Sizes sm, md, lg and xl; any other size can be passed in pixels.',
  layer: 'atom',
  examples: [{ title: 'Sizes', Preview: OrbSizesExample }],
};
