import { View } from 'react-native';

import { useControllableState } from '@/hooks/use-controllable-state';
import { cn } from '@/lib/utils';

import { RadioItem } from './radio-item';
import type { RadioGroupProps } from './radio-group.types';

export function RadioGroup({
  options,
  value,
  defaultValue,
  onValueChange,
  accessibilityLabel,
  className,
}: RadioGroupProps) {
  const [selected, setSelected] = useControllableState<string | undefined>({
    value,
    defaultValue,
    onChange: (next) => next !== undefined && onValueChange?.(next),
  });

  return (
    <View
      role="radiogroup"
      aria-label={accessibilityLabel}
      className={cn('w-full gap-1', className)}>
      {options.map((option) => (
        <RadioItem
          key={option.value}
          {...option}
          checked={selected === option.value}
          onSelect={() => setSelected(option.value)}
        />
      ))}
    </View>
  );
}
