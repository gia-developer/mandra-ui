import { View } from 'react-native';

import { Alert } from '@/components/ui/alert';

import { DocsSpecimen } from '../../../components/docs-specimen';

const noop = () => {};

export function AlertVariantsExample() {
  return (
    <View className="w-full max-w-sm gap-6">
      <DocsSpecimen label="default" fill>
        <Alert title="Heads up" description="Transfers to new recipients can take up to 2 hours." />
      </DocsSpecimen>
      <DocsSpecimen label="warning" fill>
        <Alert
          variant="warning"
          title="Needs your attention"
          description="Check this before you continue."
        />
      </DocsSpecimen>
      <DocsSpecimen label="destructive" fill>
        <Alert
          variant="destructive"
          title="Something went wrong"
          description="We could not complete this. Try again."
        />
      </DocsSpecimen>
    </View>
  );
}

export function AlertRiskExample() {
  return (
    <View className="w-full max-w-sm gap-6">
      <DocsSpecimen label="risk-low" fill>
        <Alert
          variant="risk-low"
          title="Low risk"
          description="This recipient is in your contacts and the name matches."
        />
      </DocsSpecimen>
      <DocsSpecimen label="risk-medium" fill>
        <Alert
          variant="risk-medium"
          title="Check before you pay"
          description="This is a new recipient and the amount is higher than usual."
        />
      </DocsSpecimen>
      <DocsSpecimen label="risk-high, with action" fill>
        <Alert
          variant="risk-high"
          title="This could be a scam"
          description="The account name does not match and you are on a call."
          action={{ label: 'Stop payment', onPress: noop }}
        />
      </DocsSpecimen>
    </View>
  );
}

export function AlertAgentExample() {
  return (
    <View className="w-full max-w-sm">
      <DocsSpecimen label="agent, with action" fill>
        <Alert
          variant="agent"
          title="Your agent needs approval"
          description="Shopping Agent wants to pay €84.20 to Grocer Co."
          action={{ label: 'Review', onPress: noop }}
        />
      </DocsSpecimen>
    </View>
  );
}
