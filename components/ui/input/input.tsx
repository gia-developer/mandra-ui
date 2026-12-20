import { TextInput, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { textVariants } from '@/components/ui/text';
import { NO_AUTOFILL_PROPS } from '@/constants/input';
import { useFocusRing } from '@/hooks/use-focus-ring';
import { cn } from '@/lib/utils';

import { INPUT_ICON_SIZE, INPUT_TEXT_VARIANT } from './input.constants';
import type { InputProps } from './input.types';
import { inputContainerVariants, inputFieldClassName } from './input.variants';

export function Input({
  size = 'default',
  error = false,
  disabled = false,
  leadingIcon,
  trailingIcon,
  className,
  inputClassName,
  onFocus,
  onBlur,
  ...props
}: InputProps) {
  const ring = useFocusRing('ringNeutral');

  return (
    <View
      className={cn(inputContainerVariants({ size, error, disabled }), className)}
      style={ring.ringStyle}>
      {leadingIcon ? <Icon as={leadingIcon} size={INPUT_ICON_SIZE} tone="muted" /> : null}
      <TextInput
        editable={!disabled}
        aria-disabled={disabled}
        aria-invalid={error}
        onFocus={(event) => {
          ring.onFocus();
          onFocus?.(event);
        }}
        onBlur={(event) => {
          ring.onBlur();
          onBlur?.(event);
        }}
        className={cn(
          textVariants({ variant: INPUT_TEXT_VARIANT }),
          inputFieldClassName,
          inputClassName
        )}
        {...props}
        {...NO_AUTOFILL_PROPS}
      />
      {trailingIcon ? <Icon as={trailingIcon} size={INPUT_ICON_SIZE} tone="muted" /> : null}
    </View>
  );
}
