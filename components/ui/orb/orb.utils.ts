import { ORB_CUSTOM_GLOW, ORB_GLOW, ORB_MEDIA_SCALE, ORB_SIZE } from './orb.constants';
import type { OrbSize } from './orb.types';

export const resolveOrbMetrics = (size: OrbSize | number) => {
  const diameter = typeof size === 'number' ? size : ORB_SIZE[size];
  const glow = typeof size === 'number' ? ORB_CUSTOM_GLOW : ORB_GLOW[size];
  const media = diameter * ORB_MEDIA_SCALE;
  return { diameter, glow, media, mediaOffset: (diameter - media) / 2 };
};
