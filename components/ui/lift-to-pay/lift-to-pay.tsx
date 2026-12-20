import { ArrowUp, LoaderCircle } from 'lucide-react-native';
import { Animated, View } from 'react-native';

import { Backdrop } from '@/components/ui/backdrop';
import { buttonContentVariants, buttonVariants } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import {
  LIFT_TO_PAY_ACTIVATE,
  LIFT_TO_PAY_LABEL_VARIANT,
  LIFT_TO_PAY_LABELS,
} from './lift-to-pay.constants';
import type { LiftToPayProps, LiftToPayState } from './lift-to-pay.types';
import { useLiftGesture } from './use-lift-gesture';

export function LiftToPay({
  onConfirm,
  sending = false,
  labels,
  accessibilityLabel,
  className,
}: LiftToPayProps) {
  const { lifting, offset, panHandlers } = useLiftGesture({ enabled: !sending, onConfirm });
  const state: LiftToPayState = sending ? 'sending' : lifting ? 'lifting' : 'idle';
  const label = { ...LIFT_TO_PAY_LABELS, ...labels }[state];

  return (
    <Backdrop glow="bottom" className={cn('h-48 w-full', className)}>
      <View className="flex-1 items-center justify-end pb-6">
        <Animated.View style={{ transform: [{ translateY: offset }] }}>
          <View className="items-center gap-3">
            <Text variant={LIFT_TO_PAY_LABEL_VARIANT} aria-live="polite">
              {label}
            </Text>
            <View
              role="button"
              aria-label={accessibilityLabel ?? LIFT_TO_PAY_LABELS.idle}
              aria-busy={sending}
              accessibilityActions={[{ name: LIFT_TO_PAY_ACTIVATE }]}
              onAccessibilityAction={(event) =>
                event.nativeEvent.actionName === LIFT_TO_PAY_ACTIVATE && !sending && onConfirm()
              }
              className={cn(
                buttonVariants({ variant: 'default', size: 'icon-lg' }),
                lifting && 'opacity-90'
              )}
              {...panHandlers}>
              <Icon
                as={sending ? LoaderCircle : ArrowUp}
                size="lg"
                spinning={sending}
                className={buttonContentVariants({ variant: 'default' })}
              />
            </View>
          </View>
        </Animated.View>
      </View>
    </Backdrop>
  );
}
