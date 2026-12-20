import { Image, View } from 'react-native';

import { useThemeColors } from '@/hooks/use-theme-colors';
import { cn } from '@/lib/utils';

import { DEFAULT_ORB_SIZE, ORB_SOURCE } from './orb.constants';
import type { OrbProps } from './orb.types';
import { resolveOrbMetrics } from './orb.utils';

export function Orb({
  size = DEFAULT_ORB_SIZE,
  glow = true,
  source = ORB_SOURCE,
  className,
}: OrbProps) {
  const colors = useThemeColors();
  const { diameter, glow: glowSpec, media, mediaOffset } = resolveOrbMetrics(size);

  return (
    <View
      aria-hidden
      className={cn('shrink-0 rounded-full', className)}
      style={{
        width: diameter,
        height: diameter,
        boxShadow: glow ? `0px 0px ${glowSpec.radius}px ${colors[glowSpec.token]}` : undefined,
      }}>
      <View className="flex-1 overflow-hidden rounded-full">
        <Image
          source={source}
          resizeMode="cover"
          style={{
            position: 'absolute',
            width: media,
            height: media,
            top: mediaOffset,
            left: mediaOffset,
          }}
        />
      </View>
    </View>
  );
}
