import * as Slot from '@rn-primitives/slot';
import { useContext } from 'react';
import { Text as NativeText } from 'react-native';

import { cn } from '@/lib/utils';

import { DEFAULT_TEXT_VARIANT } from './text.constants';
import { TextClassContext } from './text.context';
import type { TextProps } from './text.types';
import { textVariants } from './text.variants';

export function Text({
  variant = DEFAULT_TEXT_VARIANT,
  tone,
  asChild = false,
  className,
  ...props
}: TextProps) {
  const contextClassName = useContext(TextClassContext);
  const Component = asChild ? Slot.Text : NativeText;

  return (
    <Component
      className={cn(textVariants({ variant, tone }), contextClassName, className)}
      {...props}
    />
  );
}
