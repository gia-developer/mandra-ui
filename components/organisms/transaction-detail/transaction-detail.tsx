import { View } from 'react-native';

import { AgentIdentity } from '@/components/ui/agent-identity';
import { Alert } from '@/components/ui/alert';
import { AmountDisplay } from '@/components/ui/amount-display';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { DetailRow } from '@/components/ui/detail-row';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import { TransactionDetailSkeleton } from './transaction-detail-skeleton';
import { TRANSACTION_STATUS } from './transaction-detail.constants';
import type {
  TransactionDetailLoadingProps,
  TransactionDetailProps,
} from './transaction-detail.types';

export function TransactionDetail(props: TransactionDetailProps | TransactionDetailLoadingProps) {
  if (props.loading) {
    return <TransactionDetailSkeleton rows={props.rows} className={props.className} />;
  }

  const {
    status,
    avatar,
    amountLabel,
    whole,
    decimals,
    details,
    statusLabel,
    notice,
    paidBy,
    action,
  } = props;
  const statusConfig = TRANSACTION_STATUS[status];

  return (
    <View className={cn('w-full items-center gap-6', props.className)}>
      <View className="items-center gap-3">
        <Avatar {...avatar} size="lg" />
        <AmountDisplay
          label={amountLabel}
          whole={whole}
          decimals={decimals}
          size="lg"
          align="center"
          showToggle={false}
        />
        <Badge variant={statusConfig.badge} icon={statusConfig.icon} className="self-center">
          {statusLabel ?? statusConfig.label}
        </Badge>
      </View>
      {notice && statusConfig.notice ? (
        <Alert
          variant={statusConfig.notice}
          title={notice.title}
          description={notice.description}
        />
      ) : null}
      {paidBy ? (
        <Card contentClassName="gap-3">
          <Text variant="sm-medium" tone="muted">
            {paidBy.label}
          </Text>
          <AgentIdentity name={paidBy.name} company={paidBy.company} status={paidBy.status} />
        </Card>
      ) : null}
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
      {action ? (
        <Button
          size="lg"
          variant={action.variant ?? 'outline'}
          onPress={action.onPress}
          className="w-full">
          {action.label}
        </Button>
      ) : null}
    </View>
  );
}
