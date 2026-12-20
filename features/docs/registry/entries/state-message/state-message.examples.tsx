import { View } from 'react-native';

import { StateMessage } from '@/components/ui/state-message';

import { DocsSpecimen } from '../../../components/docs-specimen';

const noop = () => {};

export function StateMessageVariantsExample() {
  return (
    <View className="w-full max-w-xs gap-6">
      <DocsSpecimen label="empty" fill>
        <StateMessage
          variant="empty"
          title={'Nothing here yet'}
          description={'Your payments and transfers will show up here.'}
          primaryAction={{ label: 'Add money', onPress: noop }}
        />
      </DocsSpecimen>
      <DocsSpecimen label="error" fill>
        <StateMessage
          variant="error"
          title={'Something went wrong'}
          description={"We couldn't load this. Try again in a moment."}
          primaryAction={{ label: 'Try again', onPress: noop }}
        />
      </DocsSpecimen>
      <DocsSpecimen label="offline" fill>
        <StateMessage
          variant="offline"
          title={"You're offline"}
          description={'Check your connection. Nothing was sent.'}
          primaryAction={{ label: 'Retry', onPress: noop }}
        />
      </DocsSpecimen>
      <DocsSpecimen label="payment-failed, with secondary action" fill>
        <StateMessage
          variant="payment-failed"
          title={'Payment failed'}
          description={'You have not been charged. No money left your account.'}
          primaryAction={{ label: 'Try again', onPress: noop }}
          secondaryAction={{ label: 'Contact support', onPress: noop }}
        />
      </DocsSpecimen>
      <DocsSpecimen label="success" fill>
        <StateMessage
          variant="success"
          title={'Payment sent'}
          description={'€680.00 is on its way to Marco Bellini.'}
          primaryAction={{ label: 'Done', onPress: noop }}
        />
      </DocsSpecimen>
    </View>
  );
}
