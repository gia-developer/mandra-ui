import { View } from 'react-native';

import { ScamAlert } from '@/components/organisms/scam-alert';
import { AmountDisplay } from '@/components/ui/amount-display';
import { Badge } from '@/components/ui/badge';

import { TemplateActions } from '../components/template-actions';
import { TemplatePageBar } from '../components/template-page-bar';
import { TemplateScreen } from '../components/template-screen';
import { TEMPLATE_MARCO, TEMPLATE_RENT } from '../constants/template-data';
import { TEMPLATE_BODY } from '../constants/template-layout';
import type { ScamAlertScreenProps } from './screens.types';

export function ScamAlertScreen({
  title,
  description,
  signalsTitle,
  signals,
  onCancel,
  onContinue,
}: ScamAlertScreenProps) {
  return (
    <TemplateScreen
      bodyClassName={TEMPLATE_BODY.security}
      topBar={<TemplatePageBar title="Security check" />}
      footer={
        <TemplateActions
          actions={[
            { label: 'Cancel payment', onPress: onCancel },
            { label: 'Continue anyway', variant: 'destructive', onPress: onContinue },
          ]}
        />
      }>
      <View className="w-full items-center gap-3">
        <AmountDisplay
          label={`To ${TEMPLATE_MARCO.name}`}
          whole={TEMPLATE_RENT.whole}
          decimals={TEMPLATE_RENT.decimals}
          size="lg"
          align="center"
          showToggle={false}
        />
        <Badge variant="risk-high">High risk</Badge>
      </View>
      <ScamAlert
        risk="high"
        title={title}
        description={description}
        signalsTitle={signalsTitle}
        signals={signals}
      />
    </TemplateScreen>
  );
}
