import type { DocEntry } from '../../../types/docs.types';
import { ScreenHeadingDefaultExample } from './screen-heading.examples';

export const SCREEN_HEADING_ENTRY: DocEntry = {
  slug: 'screen-heading',
  title: 'Screen heading',
  description:
    'Title and description at the top of a screen. The title is marked as the main heading.',
  layer: 'molecule',
  examples: [{ title: 'Default', Preview: ScreenHeadingDefaultExample }],
};
