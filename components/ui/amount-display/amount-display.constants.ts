import type { TypographyVariant } from '@/theme';

import type { AmountDisplaySize } from './amount-display.types';

export const AMOUNT_DISPLAY_LABEL_VARIANT: TypographyVariant = 'sm-normal';

export const AMOUNT_DISPLAY_VALUE_VARIANT: Record<AmountDisplaySize, TypographyVariant> = {
  default: '3xl-semibold',
  lg: '5xl-semibold',
};

export const AMOUNT_HIDDEN_MASK = '••••••';

export const AMOUNT_TOGGLE_LABEL = {
  show: 'Show amount',
  hide: 'Hide amount',
  hidden: 'Amount hidden',
};
