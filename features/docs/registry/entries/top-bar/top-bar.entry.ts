import type { DocEntry } from '../../../types/docs.types';
import { TopBarVariantsExample } from './top-bar.examples';

export const TOP_BAR_ENTRY: DocEntry = {
  slug: 'top-bar',
  title: 'Top bar',
  description:
    'Header at the top of every screen. Home greets the user, page adds a back button and modal adds a close button.',
  layer: 'organism',
  examples: [{ title: 'Variants', Preview: TopBarVariantsExample }],
};
