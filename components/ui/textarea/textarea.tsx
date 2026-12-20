import { TextInput } from 'react-native';

import { textVariants } from '@/components/ui/text';
import { NO_AUTOFILL_PROPS } from '@/constants/input';
import { useFocusRing } from '@/hooks/use-focus-ring';
import { cn } from '@/lib/utils';

import { TEXTAREA_MIN_LINES, TEXTAREA_TEXT_VARIANT } from './textarea.constants';
import type { TextareaProps } from './textarea.types';
import { textareaVariants } from './textarea.variants';

export function Textarea({
  error = false,
  disabled = false,
  className,
  numberOfLines = TEXTAREA_MIN_LINES,
  onFocus,
  onBlur,
  style,
  ...props
}: TextareaProps) {
  const ring = useFocusRing('ringNeutral');

  return (
    <TextInput
      multiline
      editable={!disabled}
      aria-disabled={disabled}
      aria-invalid={error}
      numberOfLines={numberOfLines}
      textAlignVertical="top"
      onFocus={(event) => {
        ring.onFocus();
        onFocus?.(event);
      }}
      onBlur={(event) => {
        ring.onBlur();
        onBlur?.(event);
      }}
      className={cn(
        textVariants({ variant: TEXTAREA_TEXT_VARIANT }),
        textareaVariants({ error, disabled }),
        className
      )}
      style={[ring.ringStyle, style]}
      {...props}
      {...NO_AUTOFILL_PROPS}
    />
  );
}
