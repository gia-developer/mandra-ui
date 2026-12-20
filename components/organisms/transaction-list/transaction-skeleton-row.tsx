import { View } from 'react-native';

import { Skeleton } from '@/components/ui/skeleton';

export function TransactionSkeletonRow() {
  return (
    <View className="w-full flex-row items-center gap-3 px-4 py-3">
      <Skeleton shape="circle" />
      <View className="flex-1 gap-2">
        <Skeleton shape="line" className="w-32" />
        <Skeleton shape="line" className="h-3 w-20" />
      </View>
      <Skeleton shape="line" className="w-16" />
    </View>
  );
}
