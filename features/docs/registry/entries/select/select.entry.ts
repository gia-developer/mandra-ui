import type { DocEntry } from '../../../types/docs.types';
import { SelectDefaultExample, SelectStatesExample } from './select.examples';

export const SELECT_ENTRY: DocEntry = {
  slug: 'select',
  title: 'Select',
  description:
    'Picks one value from a list. The trigger follows Figma; the option list uses the popover tokens until it has its own design.',
  layer: 'molecule',
  examples: [
    { title: 'Default', Preview: SelectDefaultExample },
    { title: 'Error and disabled', Preview: SelectStatesExample },
  ],
};
