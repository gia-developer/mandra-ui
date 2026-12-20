import { View } from 'react-native';

import { cn } from '@/lib/utils';

import { BackdropGlows } from './backdrop-glows';
import { BACKDROP_LAYOUTS, type BackdropLayoutKey } from './backdrop.constants';
import type { BackdropProps } from './backdrop.types';
import { backdropVariants } from './backdrop.variants';

export function Backdrop({
  format = 'screen',
  glow = 'bottom',
  children,
  className,
  contentClassName,
}: BackdropProps) {
  const key: BackdropLayoutKey = format === 'post' ? 'post-bottom' : `screen-${glow}`;
  const layout = BACKDROP_LAYOUTS[key];

  return (
    <View className={cn(backdropVariants({ format }), className)}>
      <BackdropGlows layout={layout} />
      <View className={cn('flex-1', contentClassName)}>{children}</View>
    </View>
  );
}
