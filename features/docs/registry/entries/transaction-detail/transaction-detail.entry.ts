import type { DocEntry } from '../../../types/docs.types';
import {
  TransactionDetailStatusesExample,
  TransactionDetailLoadingExample,
} from './transaction-detail.examples';

export const TRANSACTION_DETAIL_ENTRY: DocEntry = {
  slug: 'transaction-detail',
  title: 'Transaction detail',
  description: 'Full view of a single movement with its status, details and next action.',
  layer: 'organism',
  examples: [
    { title: 'Statuses', Preview: TransactionDetailStatusesExample },
    { title: 'Loading', Preview: TransactionDetailLoadingExample },
  ],
};
