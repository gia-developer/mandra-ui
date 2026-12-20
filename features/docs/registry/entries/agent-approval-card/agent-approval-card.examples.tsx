import { View } from 'react-native';

import { AgentApprovalCard } from '@/components/organisms/agent-approval-card';

import { DocsSpecimen } from '../../../components/docs-specimen';

const noop = () => {};

export function AgentApprovalCardStatesExample() {
  return (
    <View className="w-full max-w-xs">
      <DocsSpecimen label="pending" fill>
        <AgentApprovalCard
          state="pending"
          agent={{ name: 'Shopping Agent', company: 'by Acme AI', status: 'verified' }}
          amountLabel="Wants to pay Grocer Co."
          whole="€84"
          decimals=".20"
          details={[
            { label: 'Reason', value: 'Weekly groceries' },
            { label: 'Left this month', value: '€50.00 of €200' },
          ]}
          approveAction={{ label: 'Approve', onPress: noop }}
          declineAction={{ label: 'Decline', onPress: noop }}
        />
      </DocsSpecimen>
      <DocsSpecimen label="needs-auth" fill>
        <AgentApprovalCard
          state="needs-auth"
          agent={{ name: 'Shopping Agent', company: 'by Acme AI', status: 'verified' }}
          amountLabel="Wants to pay TechStore"
          whole="€1,250"
          decimals=".00"
          details={[
            { label: 'Reason', value: 'Laptop replacement' },
            { label: 'Approval limit', value: 'Above €500' },
          ]}
          approveAction={{ label: 'Approve with Face ID', onPress: noop }}
          declineAction={{ label: 'Decline', onPress: noop }}
        />
      </DocsSpecimen>
      <DocsSpecimen label="approved" fill>
        <AgentApprovalCard
          state="approved"
          agent={{ name: 'Shopping Agent', company: 'by Acme AI', status: 'verified' }}
          amountLabel="Wants to pay Grocer Co."
          whole="€84"
          decimals=".20"
          details={[
            { label: 'Reason', value: 'Weekly groceries' },
            { label: 'Left this month', value: '€50.00 of €200' },
          ]}
          approveAction={{ label: 'Approve', onPress: noop }}
          declineAction={{ label: 'Decline', onPress: noop }}
          resultText="Paid just now"
        />
      </DocsSpecimen>
      <DocsSpecimen label="declined" fill>
        <AgentApprovalCard
          state="declined"
          agent={{ name: 'Shopping Agent', company: 'by Acme AI', status: 'verified' }}
          amountLabel="Wants to pay Grocer Co."
          whole="€84"
          decimals=".20"
          details={[
            { label: 'Reason', value: 'Weekly groceries' },
            { label: 'Left this month', value: '€50.00 of €200' },
          ]}
          approveAction={{ label: 'Approve', onPress: noop }}
          declineAction={{ label: 'Decline', onPress: noop }}
          resultText="The agent was not charged"
        />
      </DocsSpecimen>
    </View>
  );
}
