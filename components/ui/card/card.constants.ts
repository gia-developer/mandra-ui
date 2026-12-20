import type { BackdropGlow } from '@/components/ui/backdrop';
import type { TypographyVariant } from '@/theme';

import type { CardVariant } from './card.types';

export const CARD_TITLE_VARIANT: TypographyVariant = 'lg-medium';

export const CARD_DESCRIPTION_VARIANT: TypographyVariant = 'sm-normal';

export const CARD_BACKDROP_GLOW: Record<Exclude<CardVariant, 'default'>, BackdropGlow> = {
  backdrop: 'bottom',
  'backdrop-inverted': 'top',
};
