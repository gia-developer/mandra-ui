import { Check, Clock, ShieldCheck } from 'lucide-react-native';
import { useState } from 'react';
import { View } from 'react-native';

import { DetailListCard } from '@/components/organisms/shared/detail-list-card';
import { AgentIdentity } from '@/components/ui/agent-identity';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { LimitRow } from '@/components/ui/limit-row';
import { PermissionExpiry } from '@/components/ui/permission-expiry';
import { RadioGroup } from '@/components/ui/radio-group';
import { SignalRow } from '@/components/ui/signal-row';
import { Text } from '@/components/ui/text';

import { TemplateGroup } from '../../components/template-group';
import { TemplatePageBar } from '../../components/template-page-bar';
import { TemplateScreen } from '../../components/template-screen';
import { TEMPLATE_AGENT } from '../../constants/template-data';
import { TEMPLATE_FLOW } from '../../constants/template-flows';
import { TEMPLATE_BODY } from '../../constants/template-layout';
import { useTemplateNav } from '../../context/template-nav.context';

const IDENTITY_CARD = 'items-center gap-0 px-6 py-[19px]';

export function ConnectAgentScreen() {
  const nav = useTemplateNav();

  return (
    <TemplateScreen
      bodyClassName={TEMPLATE_BODY.connect}
      topBar={<TemplatePageBar title="Connect an agent" />}
      footer={
        <>
          <Button size="lg" className="w-full" onPress={() => nav.go('05')}>
            Continue
          </Button>
          <Button size="lg" variant="outline" className="w-full" onPress={nav.back}>
            Not now
          </Button>
        </>
      }>
      <Card variant="backdrop-inverted" size="lg" contentClassName={IDENTITY_CARD}>
        <AgentIdentity layout="stacked" {...TEMPLATE_AGENT} />
      </Card>
      <Alert
        variant="agent"
        title="Shopping Agent wants to pay for you"
        description="It can only spend within the limits you set. You approve anything above them."
      />
      <Card contentClassName="gap-3">
        <Text variant="sm-medium" tone="muted">
          How it works
        </Text>
        <SignalRow risk="low" icon={ShieldCheck} text="You approve payments above your limit" />
        <SignalRow risk="low" icon={Check} text="Every agent payment is labelled" />
        <SignalRow risk="low" icon={Clock} text="Pause or revoke access at any time" />
      </Card>
    </TemplateScreen>
  );
}

export function AuthorizeAgentScreen() {
  const nav = useTemplateNav();
  const [groceries, setGroceries] = useState(true);
  const [transport, setTransport] = useState(true);
  const [subscriptions, setSubscriptions] = useState(false);

  return (
    <TemplateScreen
      bodyClassName={TEMPLATE_BODY.page}
      topBar={<TemplatePageBar title="What it can do" />}
      footer={
        <Button size="lg" className="w-full" onPress={() => nav.go('06')}>
          Continue
        </Button>
      }>
      <AgentIdentity layout="row" {...TEMPLATE_AGENT} />
      <TemplateGroup title="Allowed to buy">
        <Card contentClassName="gap-0 px-0 py-1">
          <LimitRow
            title="Groceries"
            description="Supermarkets and food delivery"
            control={{ type: 'switch', checked: groceries, onCheckedChange: setGroceries }}
            separator
          />
          <LimitRow
            title="Transport"
            description="Rides, fuel and public transport"
            control={{ type: 'switch', checked: transport, onCheckedChange: setTransport }}
            separator
          />
          <LimitRow
            title="Subscriptions"
            description="Recurring services"
            control={{ type: 'switch', checked: subscriptions, onCheckedChange: setSubscriptions }}
          />
        </Card>
      </TemplateGroup>
      <Text variant="sm-normal" tone="muted">
        You can change these permissions at any time.
      </Text>
    </TemplateScreen>
  );
}

export function SpendingLimitsScreen() {
  const nav = useTemplateNav();
  const [type, setType] = useState('payment');

  return (
    <TemplateScreen
      bodyClassName={TEMPLATE_BODY.page}
      topBar={<TemplatePageBar title="Spending limits" />}
      footer={
        <Button size="lg" className="w-full" onPress={() => nav.goTo(TEMPLATE_FLOW.agentControl)}>
          Connect agent
        </Button>
      }>
      <TemplateGroup title="Limit type">
        <RadioGroup
          accessibilityLabel="Limit type"
          value={type}
          onValueChange={setType}
          options={[
            {
              value: 'payment',
              label: 'Per payment',
              description: 'Ask me above this amount on each payment.',
            },
            {
              value: 'day',
              label: 'Per day',
              description: 'Total the agent can spend in one day.',
            },
            {
              value: 'month',
              label: 'Per month',
              description: 'Total the agent can spend in one month.',
            },
          ]}
        />
      </TemplateGroup>
      <TemplateGroup title="Amount and duration">
        <View className="w-full gap-2">
          <Card contentClassName="gap-0 px-0 py-1">
            <LimitRow
              title="Amount"
              description="Ask me above this on each payment"
              control={{ type: 'value', value: '€50', onPress: () => {} }}
            />
          </Card>
          <PermissionExpiry
            state="active"
            title="Can buy until Dec 31"
            description="This agent's permission ends automatically."
          />
        </View>
      </TemplateGroup>
      <DetailListCard
        rows={[
          { label: 'Shopping Agent can spend', value: '€50 per payment' },
          { label: 'Access ends', value: 'Dec 31, 2026' },
        ]}
      />
    </TemplateScreen>
  );
}
