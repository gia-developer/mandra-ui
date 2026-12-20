import { Pressable } from 'react-native';

import { AgentApprovalCard } from '@/components/organisms/agent-approval-card';
import { AmountDisplay } from '@/components/ui/amount-display';
import { BiometricConfirm } from '@/components/ui/biometric-confirm';
import { Button } from '@/components/ui/button';

import { TemplatePageBar } from '../../components/template-page-bar';
import { TemplateScreen } from '../../components/template-screen';
import { TEMPLATE_AGENT, TEMPLATE_GROCERIES } from '../../constants/template-data';
import { TEMPLATE_FLOW } from '../../constants/template-flows';
import { TEMPLATE_BODY } from '../../constants/template-layout';
import { TEMPLATE_RENT_DETAILS } from '../../constants/template-transactions';
import { useTemplateNav } from '../../context/template-nav.context';
import { LockScreen } from '../../screens/lock-screen';
import { TransactionScreen } from '../../screens/transaction-screen';

export function LockScreenRequestScreen() {
  const nav = useTemplateNav();
  return (
    <LockScreen
      body="Wants to pay €84.20 to Grocer Co. Tap to review."
      onPress={() => nav.go('08')}
    />
  );
}

export function ApproveOrDeclineScreen() {
  const nav = useTemplateNav();

  return (
    <TemplateScreen
      bodyClassName={TEMPLATE_BODY.page}
      topBar={<TemplatePageBar title="Payment request" />}
      footer={
        <>
          <Button size="lg" className="w-full" onPress={() => nav.go('09')}>
            Approve
          </Button>
          <Button size="lg" variant="outline" className="w-full" onPress={nav.back}>
            Decline
          </Button>
        </>
      }>
      <AgentApprovalCard
        state="pending"
        agent={TEMPLATE_AGENT}
        amountLabel={`Wants to pay ${TEMPLATE_GROCERIES.store}`}
        whole={TEMPLATE_GROCERIES.whole}
        decimals={TEMPLATE_GROCERIES.decimals}
        details={[
          { label: 'Reason', value: 'Weekly groceries' },
          { label: 'Left this month', value: '€130.00 of €200' },
        ]}
      />
    </TemplateScreen>
  );
}

export function ConfirmFaceIdScreen() {
  const nav = useTemplateNav();

  return (
    <TemplateScreen
      bodyClassName={TEMPLATE_BODY.center}
      topBar={<TemplatePageBar title="Confirm payment" />}
      footer={
        <Button size="lg" variant="outline" className="w-full" onPress={nav.back}>
          Cancel
        </Button>
      }>
      <AmountDisplay
        label={`To ${TEMPLATE_GROCERIES.store}`}
        whole={TEMPLATE_GROCERIES.whole}
        decimals={TEMPLATE_GROCERIES.decimals}
        size="lg"
        align="center"
        showToggle={false}
      />
      <Pressable
        role="button"
        aria-label="Confirm with Face ID"
        className="w-full"
        onPress={() => nav.go('10')}>
        <BiometricConfirm
          state="scanning"
          title="Confirm with Face ID"
          description="Look at your phone to approve this payment."
        />
      </Pressable>
    </TemplateScreen>
  );
}

export function PaidByAgentScreen() {
  const nav = useTemplateNav();

  return (
    <TransactionScreen
      bodyClassName={TEMPLATE_BODY.page}
      status="sent"
      avatar={{ type: 'initials', initials: 'GC' }}
      amountLabel={`To ${TEMPLATE_GROCERIES.store}`}
      whole={`−${TEMPLATE_GROCERIES.whole}`}
      decimals={TEMPLATE_GROCERIES.decimals}
      paidBy={{ label: 'Paid by', ...TEMPLATE_AGENT }}
      details={[
        { label: 'To', value: TEMPLATE_GROCERIES.store },
        TEMPLATE_RENT_DETAILS[1],
        { label: 'Reference', value: TEMPLATE_GROCERIES.reference },
        TEMPLATE_RENT_DETAILS[3],
      ]}
      action={{ label: 'Manage agent', onPress: () => nav.goTo(TEMPLATE_FLOW.agentControl) }}
    />
  );
}
