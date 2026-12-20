import { View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import { SIGNAL_ICON_SIZE, SIGNAL_TEXT_VARIANT } from './signal-row.constants';
import type { SignalRowProps } from './signal-row.types';
import { signalIconVariants } from './signal-row.variants';

export function SignalRow({ icon, text, risk, className }: SignalRowProps) {
  return (
    <View className={cn('w-full flex-row items-start gap-3', className)}>
      <Icon as={icon} size={SIGNAL_ICON_SIZE} className={signalIconVariants({ risk })} />
      <Text variant={SIGNAL_TEXT_VARIANT} className="flex-1 text-card-foreground">
        {text}
      </Text>
    </View>
  );
}
