import { View } from 'react-native';

import { AgentIdentity } from '@/components/ui/agent-identity';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function AgentIdentityRowExample() {
  return (
    <View className="w-full max-w-xs gap-6">
      <DocsSpecimen label="row, verified" fill>
        <AgentIdentity name="Shopping Agent" company="by Acme AI" status="verified" />
      </DocsSpecimen>
      <DocsSpecimen label="row, unverified" fill>
        <AgentIdentity name="Shopping Agent" company="by Acme AI" status="unverified" />
      </DocsSpecimen>
      <DocsSpecimen label="row, paused" fill>
        <AgentIdentity name="Shopping Agent" company="by Acme AI" status="paused" />
      </DocsSpecimen>
      <DocsSpecimen label="row, revoked" fill>
        <AgentIdentity name="Shopping Agent" company="by Acme AI" status="revoked" />
      </DocsSpecimen>
    </View>
  );
}

export function AgentIdentityStackedExample() {
  return (
    <View className="flex-row flex-wrap justify-center gap-8">
      <DocsSpecimen label="stacked, verified">
        <AgentIdentity
          name="Shopping Agent"
          company="by Acme AI"
          status="verified"
          layout="stacked"
        />
      </DocsSpecimen>
      <DocsSpecimen label="stacked, unverified">
        <AgentIdentity
          name="Shopping Agent"
          company="by Acme AI"
          status="unverified"
          layout="stacked"
        />
      </DocsSpecimen>
      <DocsSpecimen label="stacked, paused">
        <AgentIdentity
          name="Shopping Agent"
          company="by Acme AI"
          status="paused"
          layout="stacked"
        />
      </DocsSpecimen>
      <DocsSpecimen label="stacked, revoked">
        <AgentIdentity
          name="Shopping Agent"
          company="by Acme AI"
          status="revoked"
          layout="stacked"
        />
      </DocsSpecimen>
    </View>
  );
}
