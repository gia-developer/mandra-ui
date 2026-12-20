import type { ThemeToken } from '@/theme';

import type { OrbSize } from './orb.types';

export const ORB_SOURCE = require('@/assets/images/orb.webp');

export const ORB_SIZE: Record<OrbSize, number> = {
  sm: 48,
  md: 96,
  lg: 192,
  xl: 320,
};

export const ORB_GLOW: Record<OrbSize, { radius: number; token: ThemeToken }> = {
  sm: { radius: 16, token: 'glowAgent' },
  md: { radius: 16, token: 'glowAgent' },
  lg: { radius: 40, token: 'glowAgent' },
  xl: { radius: 64, token: 'glowAgentStrong' },
};

export const ORB_CUSTOM_GLOW = ORB_GLOW.sm;

export const ORB_MEDIA_SCALE = 70 / 48;

export const DEFAULT_ORB_SIZE: OrbSize = 'sm';
