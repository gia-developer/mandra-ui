import type { TypographyVariant } from '@/theme';

import type { LiftToPayLabels } from './lift-to-pay.types';

export const LIFT_TO_PAY_LABELS: LiftToPayLabels = {
  idle: 'Lift to pay',
  lifting: 'Release to send',
  sending: 'Sending…',
};

export const LIFT_TO_PAY_LABEL_VARIANT: TypographyVariant = 'sm-medium';

export const LIFT_TO_PAY_MAX_LIFT = 40;

export const LIFT_TO_PAY_THRESHOLD = 32;

export const LIFT_TO_PAY_ACTIVATE = 'activate';
