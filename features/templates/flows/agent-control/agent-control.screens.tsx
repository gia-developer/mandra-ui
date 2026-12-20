import { useState } from 'react';

import { AgentPermissions } from '@/components/organisms/agent-permissions';
import { Button } from '@/components/ui/button';

import { TemplateAlertDialog } from '../../components/template-alert-dialog';
import { TemplatePageBar } from '../../components/template-page-bar';
import { TemplateScreen } from '../../components/template-screen';
import { TEMPLATE_AGENT } from '../../constants/template-data';
import { TEMPLATE_BODY } from '../../constants/template-layout';
import { useTemplateNav } from '../../context/template-nav.context';

const REVOKE_SCREEN = '11-revoke-access';

function AgentControl({ dialog = false }: { dialog?: boolean }) {
  const nav = useTemplateNav();
  const [paused, setPaused] = useState(false);
  const [groceries, setGroceries] = useState(true);

  return (
    <TemplateScreen
      bodyClassName={TEMPLATE_BODY.agent}
      topBar={<TemplatePageBar title="Agent" />}
      footer={
        <>
          <Button
            size="lg"
            variant={paused ? 'default' : 'outline'}
            className="w-full"
            onPress={() => setPaused(!paused)}>
            {paused ? 'Resume agent' : 'Pause agent'}
          </Button>
          <Button
            size="lg"
            variant="destructive"
            className="w-full"
            onPress={() => nav.go(REVOKE_SCREEN)}>
            Revoke access
          </Button>
        </>
      }
      overlay={
        dialog ? (
          <TemplateAlertDialog
            title="Revoke Shopping Agent?"
            description="It will stop making payments right away. You can connect it again later."
            primary={{ label: 'Cancel' }}
            secondary={{ label: 'Revoke access', variant: 'destructive' }}
          />
        ) : null
      }>
      <AgentPermissions
        status={paused ? 'paused' : 'active'}
        name={TEMPLATE_AGENT.name}
        company={TEMPLATE_AGENT.company}
        limits={[
          {
            title: 'Spent this month',
            description: '€150 of €200',
            control: { type: 'progress', value: 75 },
          },
          {
            title: 'Monthly limit',
            description: 'Resets on the 1st',
            control: { type: 'value', value: '€200', onPress: () => {} },
          },
          {
            title: 'Groceries',
            description: 'Allowed to buy',
            control: { type: 'switch', checked: groceries, onCheckedChange: setGroceries },
          },
        ]}
        revokedNotice={{
          title: 'Access revoked',
          description:
            'This agent can no longer make payments. Connect it again to restore access.',
        }}
      />
    </TemplateScreen>
  );
}

export function AgentControlScreen() {
  return <AgentControl />;
}

export function RevokeAccessScreen() {
  return <AgentControl dialog />;
}
