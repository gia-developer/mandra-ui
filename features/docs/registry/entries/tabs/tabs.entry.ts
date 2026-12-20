import type { DocEntry } from '../../../types/docs.types';
import { TabsDefaultExample } from './tabs.examples';

export const TABS_ENTRY: DocEntry = {
  slug: 'tabs',
  title: 'Tabs',
  description: 'Switches between views of the same content. Two or three options fill the width.',
  layer: 'molecule',
  examples: [{ title: 'Two and three options', Preview: TabsDefaultExample }],
};
