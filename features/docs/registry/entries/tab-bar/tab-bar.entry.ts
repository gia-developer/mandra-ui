import type { DocEntry } from '../../../types/docs.types';
import { TabBarExample } from './tab-bar.examples';

export const TAB_BAR_ENTRY: DocEntry = {
  slug: 'tab-bar',
  title: 'Tab bar',
  description: 'Glass navigation pinned to the bottom of the app. The orb tab opens the agent.',
  layer: 'organism',
  examples: [{ title: 'Interactive', Preview: TabBarExample }],
};
