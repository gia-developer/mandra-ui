import { View } from 'react-native';

import { Countdown } from '@/components/ui/countdown';
import { useCountdown } from '@/hooks/use-countdown';

import { DocsSpecimen } from '../../../components/docs-specimen';

const TOTAL_SECONDS = 1800;

const LABELS = {
  runningLabel: 'You can send this payment in',
  readyLabel: 'Cooling-off period complete',
  readyText: 'You can send now',
  runningHelper: 'We added this pause because the payment looks risky. You can cancel any time.',
  readyHelper: 'Check the details once more before you confirm.',
};

export function CountdownRunningExample() {
  const remaining = useCountdown(TOTAL_SECONDS);

  return (
    <View className="w-full max-w-xs">
      <DocsSpecimen label="running, live" fill>
        <Countdown remainingSeconds={remaining} totalSeconds={TOTAL_SECONDS} {...LABELS} />
      </DocsSpecimen>
    </View>
  );
}

export function CountdownReadyExample() {
  return (
    <View className="w-full max-w-xs">
      <DocsSpecimen label="ready" fill>
        <Countdown remainingSeconds={0} totalSeconds={TOTAL_SECONDS} {...LABELS} />
      </DocsSpecimen>
    </View>
  );
}
