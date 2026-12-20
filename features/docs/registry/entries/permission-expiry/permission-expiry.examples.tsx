import { View } from 'react-native';

import { PermissionExpiry } from '@/components/ui/permission-expiry';

import { DocsSpecimen } from '../../../components/docs-specimen';

const noop = () => {};

export function PermissionExpiryStatesExample() {
  return (
    <View className="w-full max-w-sm gap-6">
      <DocsSpecimen label="active" fill>
        <PermissionExpiry
          state="active"
          title="Can buy until Dec 31"
          description="This agent's permission ends automatically."
        />
      </DocsSpecimen>
      <DocsSpecimen label="expiring-soon, with chevron" fill>
        <PermissionExpiry
          state="expiring-soon"
          title="Expires in 3 days"
          description="Tap to renew and keep this agent active."
          onPress={noop}
        />
      </DocsSpecimen>
      <DocsSpecimen label="expired" fill>
        <PermissionExpiry
          state="expired"
          title="Expired on Dec 31"
          description="This agent can no longer make payments."
        />
      </DocsSpecimen>
    </View>
  );
}
