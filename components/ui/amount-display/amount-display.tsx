import { Eye, EyeOff } from 'lucide-react-native';
import { View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useControllableState } from '@/hooks/use-controllable-state';
import { cn } from '@/lib/utils';

import {
  AMOUNT_DISPLAY_LABEL_VARIANT,
  AMOUNT_DISPLAY_VALUE_VARIANT,
  AMOUNT_HIDDEN_MASK,
  AMOUNT_TOGGLE_LABEL,
} from './amount-display.constants';
import type { AmountDisplayProps } from './amount-display.types';
import { amountDisplayVariants } from './amount-display.variants';

export function AmountDisplay({
  label,
  whole,
  decimals,
  size = 'default',
  align = 'left',
  showToggle = true,
  hidden,
  defaultHidden = false,
  onHiddenChange,
  className,
}: AmountDisplayProps) {
  const [isHidden, setHidden] = useControllableState({
    value: hidden,
    defaultValue: defaultHidden,
    onChange: onHiddenChange,
  });
  const valueVariant = AMOUNT_DISPLAY_VALUE_VARIANT[size];

  return (
    <View className={cn(amountDisplayVariants({ align }), className)}>
      <Text variant={AMOUNT_DISPLAY_LABEL_VARIANT} tone="muted">
        {label}
      </Text>
      <View className="flex-row items-center gap-2">
        {isHidden ? (
          <Text variant={valueVariant} aria-label={AMOUNT_TOGGLE_LABEL.hidden}>
            {AMOUNT_HIDDEN_MASK}
          </Text>
        ) : (
          <Text variant={valueVariant}>
            {whole}
            {decimals ? (
              <Text variant={valueVariant} tone="muted">
                {decimals}
              </Text>
            ) : null}
          </Text>
        )}
        {showToggle ? (
          <Button
            variant="ghost"
            size="icon-sm"
            icon={isHidden ? EyeOff : Eye}
            accessibilityLabel={isHidden ? AMOUNT_TOGGLE_LABEL.show : AMOUNT_TOGGLE_LABEL.hide}
            onPress={() => setHidden(!isHidden)}
          />
        ) : null}
      </View>
    </View>
  );
}
