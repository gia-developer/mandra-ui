import { View } from 'react-native';

import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Orb } from '@/components/ui/orb';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import {
  AGENT_COMPANY_VARIANT,
  AGENT_INACTIVE_STATUSES,
  AGENT_NAME_VARIANT,
  AGENT_STACKED_ORB_SIZE,
  AGENT_STATUS_BADGE,
} from './agent-identity.constants';
import type { AgentIdentityProps } from './agent-identity.types';

export function AgentIdentity({
  name,
  company,
  status,
  layout = 'row',
  statusLabel,
  className,
}: AgentIdentityProps) {
  const badge = AGENT_STATUS_BADGE[status];
  const inactive = AGENT_INACTIVE_STATUSES.includes(status);
  const statusBadge = (
    <Badge variant={badge.variant} className={layout === 'stacked' ? 'self-center' : undefined}>
      {statusLabel ?? badge.label}
    </Badge>
  );

  if (layout === 'stacked') {
    return (
      <View className={cn('items-center gap-3', className)}>
        <View className={cn(inactive && 'opacity-50')}>
          <Orb size={AGENT_STACKED_ORB_SIZE} />
        </View>
        <View className="items-center gap-1">
          <Text variant={AGENT_NAME_VARIANT.stacked} className="text-center">
            {name}
          </Text>
          <Text variant={AGENT_COMPANY_VARIANT} tone="muted" className="text-center">
            {company}
          </Text>
        </View>
        {statusBadge}
      </View>
    );
  }

  return (
    <View className={cn('w-full flex-row items-start gap-3', className)}>
      <View className={cn(inactive && 'opacity-50')}>
        <Avatar type="orb" />
      </View>
      <View className="flex-1 items-start gap-2">
        <View className="w-full gap-0.5">
          <Text variant={AGENT_NAME_VARIANT.row}>{name}</Text>
          <Text variant={AGENT_COMPANY_VARIANT} tone="muted">
            {company}
          </Text>
        </View>
        {statusBadge}
      </View>
    </View>
  );
}
