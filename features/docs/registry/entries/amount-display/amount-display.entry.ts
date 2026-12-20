import type { DocEntry } from '../../../types/docs.types';
import { AmountDisplaySizesExample, AmountDisplayCenteredExample } from './amount-display.examples';

export const AMOUNT_DISPLAY_ENTRY: DocEntry = {
  slug: 'amount-display',
  title: 'Amount display',
  description: 'Shows a balance with muted decimals and a button to hide it.',
  layer: 'molecule',
  examples: [
    { title: 'Sizes', Preview: AmountDisplaySizesExample },
    { title: 'Centered', Preview: AmountDisplayCenteredExample },
  ],
};
