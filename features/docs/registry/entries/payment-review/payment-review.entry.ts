import type { DocEntry } from '../../../types/docs.types';
import { PaymentReviewExample } from './payment-review.examples';

export const PAYMENT_REVIEW_ENTRY: DocEntry = {
  slug: 'payment-review',
  title: 'Payment review',
  description:
    'Last step before sending. The recipient check and the details are shown before the user lifts to pay.',
  layer: 'organism',
  examples: [{ title: 'Interactive', Preview: PaymentReviewExample }],
};
