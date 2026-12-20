import * as LabelPrimitive from '@rn-primitives/label';

import { Text, textVariants } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import { LABEL_TEXT_VARIANT, REQUIRED_MARK } from './label.constants';
import type { LabelProps } from './label.types';
import { labelVariants } from './label.variants';

export function Label({
  children,
  required = false,
  disabled = false,
  className,
  textClassName,
  onPress,
  onLongPress,
  onPressIn,
  onPressOut,
  ...props
}: LabelProps) {
  return (
    <LabelPrimitive.Root
      className={cn(labelVariants({ disabled }), className)}
      disabled={disabled}
      onPress={onPress}
      onLongPress={onLongPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}>
      <LabelPrimitive.Text
        className={cn(textVariants({ variant: LABEL_TEXT_VARIANT }), textClassName)}
        {...props}>
        {children}
      </LabelPrimitive.Text>
      {required ? (
        <Text variant={LABEL_TEXT_VARIANT} tone="destructive" aria-hidden>
          {REQUIRED_MARK}
        </Text>
      ) : null}
    </LabelPrimitive.Root>
  );
}
