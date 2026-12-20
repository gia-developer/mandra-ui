import { View } from 'react-native';

import { Orb } from '@/components/ui/orb';
import { Text } from '@/components/ui/text';
import { useThemeColors } from '@/hooks/use-theme-colors';
import { cn } from '@/lib/utils';

import { LOGO_METRICS, LOGO_TEXT } from './logo.constants';
import type { LogoProps } from './logo.types';

export function Logo({ size = 'default', className, textClassName }: LogoProps) {
  const colors = useThemeColors();
  const metrics = LOGO_METRICS[size];

  return (
    <View
      role="img"
      aria-label={LOGO_TEXT}
      className={cn('flex-row items-center', className)}
      style={{ gap: metrics.gap }}>
      <View
        className="rounded-full bg-background"
        style={{ boxShadow: `0px 0px ${metrics.glow}px ${colors.glowAgent}` }}>
        <Orb size={metrics.orb} glow={false} />
      </View>
      <Text variant={metrics.text} aria-hidden className={cn('text-foreground', textClassName)}>
        {LOGO_TEXT}
      </Text>
    </View>
  );
}
