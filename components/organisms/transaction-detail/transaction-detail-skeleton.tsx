import { View } from 'react-native';

import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

import { TRANSACTION_DETAIL_SKELETON_ROWS } from './transaction-detail.constants';
import type { TransactionDetailLoadingProps } from './transaction-detail.types';

export function TransactionDetailSkeleton({
  rows = TRANSACTION_DETAIL_SKELETON_ROWS,
  className,
}: Omit<TransactionDetailLoadingProps, 'loading'>) {
  return (
    <View aria-busy className={cn('w-full items-center gap-6', className)}>
      <View className="items-center gap-3">
        <Skeleton shape="circle" className="h-14 w-14" />
        <Skeleton shape="line" className="w-24" />
        <Skeleton shape="line" className="h-10 w-40" />
        <Skeleton shape="line" className="h-6 w-20" />
      </View>
      <Card contentClassName="gap-0 px-4 py-1">
        {Array.from({ length: rows }, (_, index) => (
          <View key={index} className="h-11 w-full flex-row items-center justify-between">
            <Skeleton shape="line" className="w-20" />
            <Skeleton shape="line" className="w-28" />
          </View>
        ))}
      </Card>
    </View>
  );
}
