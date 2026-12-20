import { View } from 'react-native';

import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

import {
  AGENT_PERMISSIONS_IDENTITY_CARD,
  AGENT_PERMISSIONS_LIMITS_CARD,
  AGENT_PERMISSIONS_SKELETON_ROWS,
} from './agent-permissions.constants';
import type { AgentPermissionsLoadingProps } from './agent-permissions.types';

export function AgentPermissionsSkeleton({
  rows = AGENT_PERMISSIONS_SKELETON_ROWS,
  className,
}: Omit<AgentPermissionsLoadingProps, 'loading'>) {
  return (
    <View aria-busy className={cn('w-full gap-4', className)}>
      <Card
        variant="backdrop-inverted"
        size="lg"
        contentClassName={AGENT_PERMISSIONS_IDENTITY_CARD}>
        <View className="items-center gap-3">
          <Skeleton shape="circle" className="h-24 w-24" />
          <Skeleton shape="line" className="h-6 w-40" />
          <Skeleton shape="line" className="w-24" />
          <Skeleton shape="line" className="h-6 w-20" />
        </View>
      </Card>
      <Skeleton shape="block" className="h-20 w-full" />
      <Card contentClassName={AGENT_PERMISSIONS_LIMITS_CARD}>
        {Array.from({ length: rows }, (_, index) => (
          <View key={index} className="h-16 w-full justify-center gap-2 px-4 py-3">
            <Skeleton shape="line" className="w-32" />
            <Skeleton shape="line" className="h-3 w-20" />
          </View>
        ))}
      </Card>
    </View>
  );
}
