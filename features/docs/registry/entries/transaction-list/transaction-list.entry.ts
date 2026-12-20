import type { DocEntry } from '../../../types/docs.types';
import { TransactionListStatesExample } from './transaction-list.examples';

export const TRANSACTION_LIST_ENTRY: DocEntry = {
  slug: 'transaction-list',
  title: 'Transaction list',
  description: 'Latest movements grouped in a card, with loading and empty states.',
  layer: 'organism',
  examples: [{ title: 'States', Preview: TransactionListStatesExample }],
};
