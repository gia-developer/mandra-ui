import { View } from 'react-native';

import { AmountDisplay } from '@/components/ui/amount-display';
import { Card } from '@/components/ui/card';
import { QuickAction } from '@/components/ui/quick-action';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

import type { BalanceHeaderProps } from './balance-header.types';

export function BalanceHeader({
  label,
  whole,
  decimals,
  loading = false,
  hidden,
  defaultHidden,
  onHiddenChange,
  actions,
  className,
}: BalanceHeaderProps) {
  return (
    <View className={cn('w-full gap-6', className)}>
      <Card variant="backdrop" size="lg" contentClassName="gap-0 p-6">
        {loading ? (
          <View className="gap-3" aria-busy>
            <Skeleton shape="line" className="w-24" />
            <Skeleton shape="line" className="h-9 w-40" />
          </View>
        ) : (
          <AmountDisplay
            label={label}
            whole={whole}
            decimals={decimals}
            hidden={hidden}
            defaultHidden={defaultHidden}
            onHiddenChange={onHiddenChange}
          />
        )}
      </Card>
      <View
        pointerEvents={loading ? 'none' : 'auto'}
        aria-disabled={loading}
        className={cn('w-full flex-row', loading && 'opacity-50')}>
        {actions.map((action) => (
          <View key={action.label} className="flex-1 items-center">
            <QuickAction {...action} />
          </View>
        ))}
      </View>
    </View>
  );
}
