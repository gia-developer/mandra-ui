import type { DocEntry } from '../../../types/docs.types';
import { LimitRowControlsExample } from './limit-row.examples';

export const LIMIT_ROW_ENTRY: DocEntry = {
  slug: 'limit-row',
  title: 'Limit row',
  description:
    'Row for agent spending rules. The control on the right can be a switch, a value or a progress bar.',
  layer: 'molecule',
  examples: [{ title: 'Controls', Preview: LimitRowControlsExample }],
};
