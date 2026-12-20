import { ChevronRight } from 'lucide-react-native';
import { View } from 'react-native';

import { Badge } from '@/components/ui/badge';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';

import {
  LIST_ITEM_AMOUNT_TONE,
  LIST_ITEM_AMOUNT_VARIANT,
  LIST_ITEM_CHEVRON_SIZE,
  LIST_ITEM_STATUS_BADGE,
} from './list-item.constants';
import type { ListItemTrailing as ListItemTrailingValue } from './list-item.types';

type ListItemTrailingProps = {
  trailing: ListItemTrailingValue;
  agentLabel?: string;
};

export function ListItemTrailing({ trailing, agentLabel }: ListItemTrailingProps) {
  if (trailing.type === 'chevron') {
    return <Icon as={ChevronRight} size={LIST_ITEM_CHEVRON_SIZE} tone="muted" />;
  }

  if (trailing.type === 'none') {
    return null;
  }

  const statusBadge = LIST_ITEM_STATUS_BADGE[trailing.status];

  return (
    <View className="items-end gap-1">
      <Text variant={LIST_ITEM_AMOUNT_VARIANT} tone={LIST_ITEM_AMOUNT_TONE[trailing.status]}>
        {trailing.amount}
      </Text>
      {statusBadge ? (
        <Badge variant={statusBadge.variant} className="self-end">
          {statusBadge.label}
        </Badge>
      ) : null}
      {agentLabel && !statusBadge ? (
        <Badge variant="agent" className="self-end">
          {agentLabel}
        </Badge>
      ) : null}
    </View>
  );
}
