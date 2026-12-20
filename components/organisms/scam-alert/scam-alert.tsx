import { View } from 'react-native';

import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { SignalRow } from '@/components/ui/signal-row';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import { SCAM_ALERT_VARIANT, SCAM_CONTINUE_VARIANT } from './scam-alert.constants';
import type { ScamAlertProps } from './scam-alert.types';

export function ScamAlert({
  risk,
  title,
  description,
  signalsTitle,
  signals,
  safeAction,
  continueAction,
  className,
}: ScamAlertProps) {
  return (
    <View className={cn('w-full gap-4', className)}>
      <Alert variant={SCAM_ALERT_VARIANT[risk]} title={title} description={description} />
      <Card contentClassName="gap-3">
        <Text variant="sm-medium" tone="muted">
          {signalsTitle}
        </Text>
        {signals.map((signal) => (
          <SignalRow key={signal.text} risk={risk} icon={signal.icon} text={signal.text} />
        ))}
      </Card>
      {safeAction && continueAction ? (
        <View className="w-full gap-3">
          <Button size="lg" className="w-full" onPress={safeAction.onPress}>
            {safeAction.label}
          </Button>
          <Button
            size="lg"
            variant={SCAM_CONTINUE_VARIANT[risk]}
            className="w-full"
            onPress={continueAction.onPress}>
            {continueAction.label}
          </Button>
        </View>
      ) : null}
    </View>
  );
}
