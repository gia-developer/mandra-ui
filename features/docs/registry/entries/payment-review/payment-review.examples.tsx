import { useState } from 'react';
import { View } from 'react-native';

import { PaymentReview } from '@/components/organisms/payment-review';

import { DocsSpecimen } from '../../../components/docs-specimen';

const SEND_DURATION_MS = 2000;

export function PaymentReviewExample() {
  const [sending, setSending] = useState(false);

  const handleConfirm = () => {
    setSending(true);
    setTimeout(() => setSending(false), SEND_DURATION_MS);
  };

  return (
    <View className="w-full max-w-sm">
      <DocsSpecimen label="Interactive, drag the button up" fill>
        <PaymentReview
          amountLabel="To Marco Bellini"
          whole="€680"
          decimals=".00"
          recipient={{
            name: 'Marco Bellini',
            account: 'IT60 •••• 4821',
            initials: 'MB',
            result: 'match',
            message: 'Name matches the account',
          }}
          details={[
            { label: 'From', value: 'Everyday •• 4821' },
            { label: 'Arrives', value: 'In seconds' },
            { label: 'Reference', value: 'RENT-NOV' },
          ]}
          onConfirm={handleConfirm}
          sending={sending}
        />
      </DocsSpecimen>
    </View>
  );
}
