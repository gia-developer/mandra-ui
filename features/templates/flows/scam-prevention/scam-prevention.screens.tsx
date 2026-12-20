import { Mic, User, X } from 'lucide-react-native';
import { useState } from 'react';
import { View } from 'react-native';

import { Alert } from '@/components/ui/alert';
import { AmountDisplay } from '@/components/ui/amount-display';
import { Button } from '@/components/ui/button';
import { Countdown } from '@/components/ui/countdown';
import { Field } from '@/components/ui/field';
import { RecipientCheck } from '@/components/ui/recipient-check';
import { useCountdown } from '@/hooks/use-countdown';

import { TemplatePageBar } from '../../components/template-page-bar';
import { TemplateScreen } from '../../components/template-screen';
import { TEMPLATE_MARCO, TEMPLATE_RENT } from '../../constants/template-data';
import { TEMPLATE_FLOW } from '../../constants/template-flows';
import { TEMPLATE_BODY } from '../../constants/template-layout';
import { useTemplateNav } from '../../context/template-nav.context';
import { ScamAlertScreen } from '../../screens/scam-alert-screen';
import type { RecipientCheckScreenProps } from './scam-prevention.types';

const COOLING_OFF_SECONDS = 1800;

const RENT_AMOUNT = {
  label: `To ${TEMPLATE_MARCO.name}`,
  whole: TEMPLATE_RENT.whole,
  decimals: TEMPLATE_RENT.decimals,
};

function RecipientCheckScreen({
  typedName,
  result,
  message,
  primary,
  secondary,
  warning = false,
}: RecipientCheckScreenProps) {
  const nav = useTemplateNav();
  const [name, setName] = useState(typedName);
  const [iban, setIban] = useState<string>(TEMPLATE_MARCO.iban);

  return (
    <TemplateScreen
      bodyClassName={TEMPLATE_BODY.page}
      topBar={<TemplatePageBar title="Send money" />}
      footer={
        <>
          <Button
            size="lg"
            className="w-full"
            onPress={() => (warning ? nav.back() : nav.goTo(TEMPLATE_FLOW.sendMoney, '38'))}>
            {primary}
          </Button>
          {secondary ? (
            <Button
              size="lg"
              variant={warning ? 'destructive' : 'outline'}
              className="w-full"
              onPress={() => (warning ? nav.go('15') : nav.back())}>
              {secondary}
            </Button>
          ) : null}
        </>
      }>
      <Field label="Recipient name" value={name} onChangeText={setName} />
      <Field label="IBAN" value={iban} onChangeText={setIban} />
      <RecipientCheck
        name={TEMPLATE_MARCO.name}
        account={TEMPLATE_MARCO.account}
        initials={TEMPLATE_MARCO.initials}
        result={result}
        message={message}
      />
      {warning ? (
        <Alert
          variant="risk-high"
          title="This account has a different owner"
          description="Scammers often ask you to pay into a “safe account”. Stop if someone told you to send this."
        />
      ) : null}
    </TemplateScreen>
  );
}

export function RecipientMatchScreen() {
  return (
    <RecipientCheckScreen
      typedName={TEMPLATE_MARCO.name}
      result="match"
      message="Name matches the account"
      primary="Continue"
    />
  );
}

export function RecipientCloseMatchScreen() {
  return (
    <RecipientCheckScreen
      typedName="Marco Belini"
      result="close-match"
      message={`Similar name. Did you mean ${TEMPLATE_MARCO.name}?`}
      primary={`Use ${TEMPLATE_MARCO.name}`}
      secondary="Cancel payment"
    />
  );
}

export function RecipientNoMatchScreen() {
  return (
    <RecipientCheckScreen
      typedName={TEMPLATE_MARCO.name}
      result="no-match"
      message="Name doesn't match the account"
      primary="Cancel payment"
      secondary="Continue anyway"
      warning
    />
  );
}

export function SecurityCheckScreen() {
  const nav = useTemplateNav();
  return (
    <ScamAlertScreen
      title="This could be a scam"
      description="The account name does not match and you are on a call."
      signalsTitle="What we noticed"
      signals={[
        { icon: X, text: "Name doesn't match the account" },
        { icon: Mic, text: "You're on a phone call" },
        { icon: User, text: 'New recipient' },
      ]}
      onCancel={() => nav.goTo(TEMPLATE_FLOW.riskQuestions, '61')}
      onContinue={() => nav.go('16')}
    />
  );
}

export function CoolingOffScreen() {
  const nav = useTemplateNav();
  const remaining = useCountdown(COOLING_OFF_SECONDS);

  return (
    <TemplateScreen
      bodyClassName={TEMPLATE_BODY.security}
      topBar={<TemplatePageBar title="Payment on hold" />}
      footer={
        <>
          <Button size="lg" className="w-full" onPress={nav.back}>
            Cancel payment
          </Button>
          <Button size="lg" variant="outline" className="w-full" disabled={remaining > 0}>
            Send payment
          </Button>
        </>
      }>
      <View className="w-full items-center">
        <AmountDisplay {...RENT_AMOUNT} size="lg" align="center" showToggle={false} />
      </View>
      <Countdown
        remainingSeconds={remaining}
        totalSeconds={COOLING_OFF_SECONDS}
        runningLabel="You can send this payment in"
        readyLabel="Cooling-off period complete"
        readyText="You can send now"
        runningHelper="We added this pause because the payment looks risky. You can cancel at any time."
        readyHelper="Check the details once more before you confirm."
      />
      <Alert
        variant="warning"
        title="Take a moment"
        description="If someone is pressuring you to pay, cancel and call your bank."
      />
    </TemplateScreen>
  );
}
