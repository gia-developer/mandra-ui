import { cssInterop } from 'nativewind';
import { Animated } from 'react-native';

import { useSpinAnimation } from '@/hooks/use-spin-animation';
import { cn } from '@/lib/utils';
import { ICON_SIZE, ICON_STROKE_WIDTH } from '@/theme';

import { DEFAULT_ICON_SIZE } from './icon.constants';
import type { IconBaseProps, IconProps } from './icon.types';
import { iconVariants } from './icon.variants';

function IconBase({ as: Component, ...props }: IconBaseProps) {
  return <Component {...props} />;
}

cssInterop(IconBase, {
  className: {
    target: 'style',
    nativeStyleToProp: {
      color: true,
      height: 'size',
      width: 'size',
    },
  },
});

export function Icon({
  as,
  size = DEFAULT_ICON_SIZE,
  tone,
  spinning = false,
  className,
  strokeWidth = ICON_STROKE_WIDTH,
  ...props
}: IconProps) {
  const rotate = useSpinAnimation(spinning);
  const icon = (
    <IconBase
      as={as}
      size={ICON_SIZE[size]}
      strokeWidth={strokeWidth}
      className={cn(iconVariants({ tone }), className)}
      {...props}
    />
  );

  if (!spinning) {
    return icon;
  }

  return <Animated.View style={{ transform: [{ rotate }] }}>{icon}</Animated.View>;
}
