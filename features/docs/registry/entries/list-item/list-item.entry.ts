import type { DocEntry } from '../../../types/docs.types';
import { ListItemAmountsExample, ListItemNavigationExample } from './list-item.examples';

export const LIST_ITEM_ENTRY: DocEntry = {
  slug: 'list-item',
  title: 'List item',
  description:
    'Row for transactions, contacts and settings. The amount color and badge follow the payment status.',
  layer: 'molecule',
  examples: [
    { title: 'Amounts', Preview: ListItemAmountsExample },
    { title: 'Chevron and none', Preview: ListItemNavigationExample },
  ],
};
