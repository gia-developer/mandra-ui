import { TransactionDetail } from '@/components/organisms/transaction-detail';
import { Button } from '@/components/ui/button';

import { TemplatePageBar } from '../components/template-page-bar';
import { TemplateScreen } from '../components/template-screen';
import { TEMPLATE_BODY } from '../constants/template-layout';
import type { TransactionScreenProps } from './screens.types';

export function TransactionScreen({ action, bodyClassName, ...detail }: TransactionScreenProps) {
  return (
    <TemplateScreen
      bodyClassName={bodyClassName ?? TEMPLATE_BODY.detail}
      topBar={<TemplatePageBar title="Transaction" action="more" />}
      footer={
        <Button size="lg" variant="outline" className="w-full" onPress={action.onPress}>
          {action.label}
        </Button>
      }>
      <TransactionDetail {...detail} />
    </TemplateScreen>
  );
}
