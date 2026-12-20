import type { IconSize, TypographyVariant } from '@/theme';

import type { AvatarSize } from './avatar.types';

export const AVATAR_DIAMETER: Record<AvatarSize, number> = {
  sm: 32,
  default: 40,
  lg: 56,
};

export const AVATAR_TEXT_VARIANT: Record<AvatarSize, TypographyVariant> = {
  sm: 'xs-medium',
  default: 'sm-medium',
  lg: 'lg-medium',
};

export const AVATAR_ICON_SIZE: Record<AvatarSize, IconSize> = {
  sm: 'sm',
  default: 'default',
  lg: 'lg',
};

export const DEFAULT_AVATAR_SIZE: AvatarSize = 'default';
