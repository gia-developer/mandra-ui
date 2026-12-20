import { Check } from 'lucide-react-native';
import { View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Progress } from '@/components/ui/progress';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import {
  COUNTDOWN_HELPER_VARIANT,
  COUNTDOWN_LABEL_VARIANT,
  COUNTDOWN_READY_ICON_SIZE,
  COUNTDOWN_READY_VARIANT,
  COUNTDOWN_TIME_VARIANT,
} from './countdown.constants';
import type { CountdownProps } from './countdown.types';
import { countdownProgress, formatCountdown } from './countdown.utils';

export function Countdown({
  remainingSeconds,
  totalSeconds,
  runningLabel,
  readyLabel,
  readyText,
  runningHelper,
  readyHelper,
  className,
}: CountdownProps) {
  const ready = remainingSeconds <= 0;
  const helper = ready ? readyHelper : runningHelper;

  return (
    <View className={cn('w-full gap-3 rounded-2xl border border-border bg-card p-5', className)}>
      <Text variant={COUNTDOWN_LABEL_VARIANT} tone="muted">
        {ready ? readyLabel : runningLabel}
      </Text>
      {ready ? (
        <View className="flex-row items-center gap-2" aria-live="polite">
          <Icon as={Check} size={COUNTDOWN_READY_ICON_SIZE} tone="success" />
          <Text variant={COUNTDOWN_READY_VARIANT} tone="success">
            {readyText}
          </Text>
        </View>
      ) : (
        <Text variant={COUNTDOWN_TIME_VARIANT} role="timer" className="text-card-foreground">
          {formatCountdown(remainingSeconds)}
        </Text>
      )}
      <Progress
        value={countdownProgress(remainingSeconds, totalSeconds)}
        variant={ready ? 'success' : 'default'}
      />
      {helper ? (
        <Text variant={COUNTDOWN_HELPER_VARIANT} tone="muted">
          {helper}
        </Text>
      ) : null}
    </View>
  );
}
