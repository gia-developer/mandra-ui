import { Pressable, View } from 'react-native';

import { Radio } from '@/components/ui/radio';
import { Text } from '@/components/ui/text';
import { toSlug } from '@/lib/string';
import { cn } from '@/lib/utils';

import { RADIO_ITEM_DESCRIPTION_VARIANT, RADIO_ITEM_LABEL_VARIANT } from './radio-group.constants';
import type { RadioItemProps } from './radio-group.types';

export function RadioItem({
  value,
  label,
  description,
  disabled = false,
  checked,
  onSelect,
}: RadioItemProps) {
  const labelId = `radio-${toSlug(value)}-label`;

  return (
    <Pressable
      disabled={disabled}
      onPress={onSelect}
      importantForAccessibility="no"
      className="w-full flex-row items-start gap-3 py-2.5">
      <Radio checked={checked} onSelect={onSelect} disabled={disabled} aria-labelledby={labelId} />
      <View className={cn('flex-1 gap-0.5', disabled && 'opacity-50')}>
        <Text nativeID={labelId} variant={RADIO_ITEM_LABEL_VARIANT}>
          {label}
        </Text>
        {description ? (
          <Text variant={RADIO_ITEM_DESCRIPTION_VARIANT} tone="muted">
            {description}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}
