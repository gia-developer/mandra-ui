import { useState } from 'react';
import { View } from 'react-native';

import { LiftToPay } from '@/components/ui/lift-to-pay';

import { DocsSpecimen } from '../../../components/docs-specimen';

const SEND_DURATION_MS = 2000;

const noop = () => {};

export function LiftToPayInteractiveExample() {
  const [sending, setSending] = useState(false);

  const handleConfirm = () => {
    setSending(true);
    setTimeout(() => setSending(false), SEND_DURATION_MS);
  };

  return (
    <View className="w-full max-w-xs">
      <DocsSpecimen label="Interactive, drag the button up" fill>
        <LiftToPay onConfirm={handleConfirm} sending={sending} />
      </DocsSpecimen>
    </View>
  );
}

export function LiftToPaySendingExample() {
  return (
    <View className="w-full max-w-xs">
      <DocsSpecimen label="sending" fill>
        <LiftToPay onConfirm={noop} sending />
      </DocsSpecimen>
    </View>
  );
}
