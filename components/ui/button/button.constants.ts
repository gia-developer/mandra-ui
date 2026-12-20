import type { IconSize, TypographyVariant } from '@/theme';

import type { ButtonSize, ButtonTextSize, ButtonVariant } from './button.types';

export const BUTTON_ICON_SIZE: Record<ButtonSize, IconSize> = {
  sm: 'sm',
  default: 'default',
  lg: 'lg',
  'icon-sm': 'default',
  icon: 'default',
  'icon-lg': 'lg',
};

const LABEL_VARIANT: Record<ButtonTextSize, TypographyVariant> = {
  sm: 'sm-medium',
  default: 'base-medium',
  lg: 'lg-medium',
};

const LINK_LABEL_VARIANT: Record<ButtonTextSize, TypographyVariant> = {
  sm: 'sm-medium-underline',
  default: 'base-medium-underline',
  lg: 'lg-medium-underline',
};

export const buttonLabelVariant = (variant: ButtonVariant, size: ButtonTextSize) =>
  variant === 'link' ? LINK_LABEL_VARIANT[size] : LABEL_VARIANT[size];
