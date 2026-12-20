import { ScanFace } from 'lucide-react-native';
import { View } from 'react-native';

import { AgentIdentity } from '@/components/ui/agent-identity';
import { AmountDisplay } from '@/components/ui/amount-display';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { DetailRow } from '@/components/ui/detail-row';
import { Text } from '@/components/ui/text';

import { AGENT_APPROVAL_RESULT } from './agent-approval-card.constants';
import type { AgentApprovalCardProps } from './agent-approval-card.types';

export function AgentApprovalCard({
  state,
  agent,
  amountLabel,
  whole,
  decimals,
  details,
  approveAction,
  declineAction,
  resultText,
  resultLabel,
  className,
}: AgentApprovalCardProps) {
  const result = AGENT_APPROVAL_RESULT[state];

  return (
    <Card size="lg" className={className}>
      <AgentIdentity {...agent} />
      <AmountDisplay label={amountLabel} whole={whole} decimals={decimals} showToggle={false} />
      <View className="w-full">
        {details.map((detail, index) => (
          <DetailRow
            key={detail.label}
            label={detail.label}
            value={detail.value}
            separator={index < details.length - 1}
          />
        ))}
      </View>
      {result ? (
        <View className="w-full flex-row items-center gap-2">
          <Badge variant={result.badge} icon={result.icon}>
            {resultLabel ?? result.label}
          </Badge>
          {resultText ? (
            <Text variant="sm-normal" tone="muted" className="flex-1">
              {resultText}
            </Text>
          ) : null}
        </View>
      ) : null}
      {!result && approveAction && declineAction ? (
        <View className="w-full gap-3">
          <Button
            size="lg"
            className="w-full"
            leadingIcon={state === 'needs-auth' ? ScanFace : undefined}
            onPress={approveAction.onPress}>
            {approveAction.label}
          </Button>
          <Button size="lg" variant="outline" className="w-full" onPress={declineAction.onPress}>
            {declineAction.label}
          </Button>
        </View>
      ) : null}
    </Card>
  );
}
