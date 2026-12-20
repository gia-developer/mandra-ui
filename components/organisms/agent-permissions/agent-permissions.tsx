import { View } from 'react-native';

import { AgentIdentity } from '@/components/ui/agent-identity';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { LimitRow } from '@/components/ui/limit-row';
import { PermissionExpiry } from '@/components/ui/permission-expiry';
import { cn } from '@/lib/utils';

import { AgentPermissionsSkeleton } from './agent-permissions-skeleton';
import {
  AGENT_PERMISSIONS_IDENTITY_CARD,
  AGENT_PERMISSIONS_IDENTITY_STATUS,
  AGENT_PERMISSIONS_LIMITS_CARD,
} from './agent-permissions.constants';
import type {
  AgentPermissionsLoadingProps,
  AgentPermissionsProps,
} from './agent-permissions.types';

export function AgentPermissions(props: AgentPermissionsProps | AgentPermissionsLoadingProps) {
  if (props.loading) {
    return <AgentPermissionsSkeleton rows={props.rows} className={props.className} />;
  }

  const {
    status,
    name,
    company,
    expiry,
    limits,
    toggleAction,
    revokeAction,
    revokedNotice,
    reconnectAction,
    showIdentity = true,
  } = props;
  const revoked = status === 'revoked';

  return (
    <View className={cn('w-full gap-4', props.className)}>
      {showIdentity ? (
        <Card
          variant="backdrop-inverted"
          size="lg"
          contentClassName={AGENT_PERMISSIONS_IDENTITY_CARD}>
          <AgentIdentity
            layout="stacked"
            name={name}
            company={company}
            status={AGENT_PERMISSIONS_IDENTITY_STATUS[status]}
          />
        </Card>
      ) : null}
      {revoked ? (
        <Alert title={revokedNotice.title} description={revokedNotice.description} />
      ) : (
        <>
          {expiry ? (
            <PermissionExpiry
              state={expiry.state ?? 'active'}
              title={expiry.title}
              description={expiry.description}
            />
          ) : null}
          <Card contentClassName={AGENT_PERMISSIONS_LIMITS_CARD}>
            {limits.map((limit, index) => (
              <LimitRow key={limit.title} {...limit} separator={index < limits.length - 1} />
            ))}
          </Card>
        </>
      )}
      {revoked && reconnectAction ? (
        <Button size="lg" variant="outline" className="w-full" onPress={reconnectAction.onPress}>
          {reconnectAction.label}
        </Button>
      ) : null}
      {!revoked && toggleAction && revokeAction ? (
        <View className="w-full gap-3">
          <Button
            size="lg"
            variant={status === 'paused' ? 'default' : 'outline'}
            className="w-full"
            onPress={toggleAction.onPress}>
            {toggleAction.label}
          </Button>
          <Button size="lg" variant="destructive" className="w-full" onPress={revokeAction.onPress}>
            {revokeAction.label}
          </Button>
        </View>
      ) : null}
    </View>
  );
}
