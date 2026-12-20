import type { TypographyVariant } from '@/theme';

import type { LogoSize } from './logo.types';

export const LOGO_TEXT = 'Mandra UI';

export const LOGO_METRICS: Record<
  LogoSize,
  { orb: number; glow: number; gap: number; text: TypographyVariant }
> = {
  default: { orb: 24, glow: 8, gap: 8, text: 'xl-medium' },
  sm: { orb: 16.8, glow: 5.6, gap: 5.6, text: 'sm-medium' },
};
