import { useState } from 'react';
import { View } from 'react-native';

import { AgentPermissions } from '@/components/organisms/agent-permissions';

import { DocsSpecimen } from '../../../components/docs-specimen';

const noop = () => {};

export function AgentPermissionsStatusesExample() {
  const [groceries, setGroceries] = useState(true);

  return (
    <View className="w-full max-w-xs">
      <DocsSpecimen label="active" fill>
        <AgentPermissions
          status="active"
          name="Shopping Agent"
          company="by Acme AI"
          expiry={{
            title: 'Can buy until Dec 31',
            description: "This agent's permission ends automatically.",
          }}
          limits={[
            {
              title: 'Spent this month',
              description: '€150 of €200',
              control: { type: 'progress', value: 75 },
            },
            {
              title: 'Monthly limit',
              description: 'Resets on the 1st',
              control: { type: 'value', value: '€200', onPress: noop },
            },
            {
              title: 'Groceries',
              description: 'Allowed to buy',
              control: { type: 'switch', checked: groceries, onCheckedChange: setGroceries },
            },
          ]}
          toggleAction={{ label: 'Pause agent', onPress: noop }}
          revokeAction={{ label: 'Revoke access', onPress: noop }}
          revokedNotice={{
            title: 'Access revoked',
            description:
              'This agent can no longer make payments. Connect it again to restore access.',
          }}
          reconnectAction={{ label: 'Connect again', onPress: noop }}
        />
      </DocsSpecimen>
      <DocsSpecimen label="paused" fill>
        <AgentPermissions
          status="paused"
          name="Shopping Agent"
          company="by Acme AI"
          expiry={{
            title: 'Can buy until Dec 31',
            description: "This agent's permission ends automatically.",
          }}
          limits={[
            {
              title: 'Spent this month',
              description: '€150 of €200',
              control: { type: 'progress', value: 75 },
            },
            {
              title: 'Monthly limit',
              description: 'Resets on the 1st',
              control: { type: 'value', value: '€200', onPress: noop },
            },
            {
              title: 'Groceries',
              description: 'Allowed to buy',
              control: { type: 'switch', checked: groceries, onCheckedChange: setGroceries },
            },
          ]}
          toggleAction={{ label: 'Resume agent', onPress: noop }}
          revokeAction={{ label: 'Revoke access', onPress: noop }}
          revokedNotice={{
            title: 'Access revoked',
            description:
              'This agent can no longer make payments. Connect it again to restore access.',
          }}
          reconnectAction={{ label: 'Connect again', onPress: noop }}
        />
      </DocsSpecimen>
      <DocsSpecimen label="revoked" fill>
        <AgentPermissions
          status="revoked"
          name="Shopping Agent"
          company="by Acme AI"
          expiry={{ title: 'Can buy until Dec 31' }}
          limits={[]}
          toggleAction={{ label: 'Pause agent', onPress: noop }}
          revokeAction={{ label: 'Revoke access', onPress: noop }}
          revokedNotice={{
            title: 'Access revoked',
            description:
              'This agent can no longer make payments. Connect it again to restore access.',
          }}
          reconnectAction={{ label: 'Connect again', onPress: noop }}
        />
      </DocsSpecimen>
      <DocsSpecimen label="loading" fill>
        <AgentPermissions loading />
      </DocsSpecimen>
    </View>
  );
}
