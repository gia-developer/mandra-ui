import { Check } from 'lucide-react-native';
import { Pressable } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { CONTROL_HIT_SLOP } from '@/constants/touch';
import { cn } from '@/lib/utils';

import { CHECKBOX_ICON_SIZE } from './checkbox.constants';
import type { CheckboxProps } from './checkbox.types';
import { checkboxVariants } from './checkbox.variants';

export function Checkbox({
  checked,
  onCheckedChange,
  disabled = false,
  error = false,
  className,
  ...props
}: CheckboxProps) {
  return (
    <Pressable
      role="checkbox"
      aria-checked={checked}
      aria-disabled={disabled}
      aria-invalid={error}
      disabled={disabled}
      hitSlop={CONTROL_HIT_SLOP}
      onPress={() => onCheckedChange(!checked)}
      className={cn(checkboxVariants({ checked, error, disabled }), className)}
      {...props}>
      {checked ? (
        <Icon as={Check} size={CHECKBOX_ICON_SIZE} className="text-solid-foreground" />
      ) : null}
    </Pressable>
  );
}
