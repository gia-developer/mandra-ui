import { View } from 'react-native';

import { AmountDisplay } from '@/components/ui/amount-display';
import { Card } from '@/components/ui/card';
import { DetailRow } from '@/components/ui/detail-row';
import { LiftToPay } from '@/components/ui/lift-to-pay';
import { RecipientCheck } from '@/components/ui/recipient-check';
import { cn } from '@/lib/utils';

import type { PaymentReviewProps } from './payment-review.types';

export function PaymentReview({
  amountLabel,
  whole,
  decimals,
  recipient,
  details,
  onConfirm,
  sending = false,
  className,
}: PaymentReviewProps) {
  return (
    <View className={cn('w-full items-center gap-8', className)}>
      <View className="w-full items-center gap-6 px-4 py-6">
        <AmountDisplay
          label={amountLabel}
          whole={whole}
          decimals={decimals}
          size="lg"
          align="center"
          showToggle={false}
        />
        <RecipientCheck {...recipient} />
        <Card contentClassName="gap-0 px-4 py-1">
          {details.map((row, index) => (
            <DetailRow
              key={row.label}
              label={row.label}
              value={row.value}
              separator={index < details.length - 1}
            />
          ))}
        </Card>
      </View>
      <LiftToPay onConfirm={onConfirm} sending={sending} />
    </View>
  );
}
