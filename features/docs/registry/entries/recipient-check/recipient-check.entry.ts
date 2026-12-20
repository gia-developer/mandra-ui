import type { DocEntry } from '../../../types/docs.types';
import { RecipientCheckResultsExample } from './recipient-check.examples';

export const RECIPIENT_CHECK_ENTRY: DocEntry = {
  slug: 'recipient-check',
  title: 'Recipient check',
  description:
    'Confirmation of payee before a transfer. The result line shows if the name matches the account.',
  layer: 'molecule',
  examples: [{ title: 'Results', Preview: RecipientCheckResultsExample }],
};
