import * as SelectPrimitive from '@rn-primitives/select';
import { Check, ChevronDown } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Text, textVariants } from '@/components/ui/text';
import { useControllableState } from '@/hooks/use-controllable-state';
import { useThemeColors } from '@/hooks/use-theme-colors';
import { focusRingShadow } from '@/lib/focus-ring';
import { cn } from '@/lib/utils';

import { SELECT_CONTENT_OFFSET, SELECT_ICON_SIZE, SELECT_TEXT_VARIANT } from './select.constants';
import type { SelectProps } from './select.types';
import { findOption } from './select.utils';
import {
  selectContentClassName,
  selectItemClassName,
  selectItemIndicatorClassName,
  selectTriggerVariants,
} from './select.variants';

export function Select({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  error = false,
  disabled = false,
  accessibilityLabel,
  className,
}: SelectProps) {
  const colors = useThemeColors();
  const [open, setOpen] = useState(false);
  const [triggerWidth, setTriggerWidth] = useState<number>();
  const [selected, setSelected] = useControllableState<string | undefined>({
    value,
    defaultValue,
    onChange: (next) => next !== undefined && onValueChange?.(next),
  });
  const option = findOption(options, selected);

  return (
    <SelectPrimitive.Root
      value={option}
      onValueChange={(next) => setSelected(next?.value)}
      onOpenChange={setOpen}
      disabled={disabled}
      className="w-full">
      <SelectPrimitive.Trigger
        aria-label={accessibilityLabel}
        aria-invalid={error}
        onLayout={(event) => setTriggerWidth(event.nativeEvent.layout.width)}
        className={cn(selectTriggerVariants({ open, error, disabled }), className)}
        style={open ? { boxShadow: focusRingShadow(colors.ringOffset, colors.ring) } : undefined}>
        <Text
          variant={SELECT_TEXT_VARIANT}
          tone={option ? 'default' : 'muted'}
          numberOfLines={1}
          className="flex-1">
          {option?.label ?? placeholder}
        </Text>
        <Icon as={ChevronDown} size={SELECT_ICON_SIZE} tone="muted" />
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Overlay style={StyleSheet.absoluteFill}>
          <SelectPrimitive.Content
            position="popper"
            sideOffset={SELECT_CONTENT_OFFSET}
            className={selectContentClassName}
            style={triggerWidth ? { width: triggerWidth } : undefined}>
            <SelectPrimitive.Viewport>
              {options.map((item) => (
                <SelectPrimitive.Item
                  key={item.value}
                  value={item.value}
                  label={item.label}
                  className={selectItemClassName}>
                  <SelectPrimitive.ItemText
                    className={cn(textVariants({ variant: SELECT_TEXT_VARIANT }), 'flex-1')}
                  />
                  <SelectPrimitive.ItemIndicator className={selectItemIndicatorClassName}>
                    <Icon as={Check} size={SELECT_ICON_SIZE} tone="primary" />
                  </SelectPrimitive.ItemIndicator>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.Viewport>
          </SelectPrimitive.Content>
        </SelectPrimitive.Overlay>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}
