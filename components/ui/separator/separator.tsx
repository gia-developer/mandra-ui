import { View } from 'react-native';

import { cn } from '@/lib/utils';

import type { SeparatorProps } from './separator.types';
import { separatorVariants } from './separator.variants';

export function Separator({
  orientation = 'horizontal',
  decorative = true,
  className,
  ...props
}: SeparatorProps) {
  return (
    <View
      role={decorative ? 'none' : 'separator'}
      aria-orientation={decorative ? undefined : (orientation ?? 'horizontal')}
      className={cn(separatorVariants({ orientation }), className)}
      {...props}
    />
  );
}
