import type { ReactNode } from 'react';

import { PaymentReview } from '@/components/organisms/payment-review';

import { TemplatePageBar } from '../components/template-page-bar';
import { TemplateScreen } from '../components/template-screen';
import {
  TEMPLATE_MARCO,
  TEMPLATE_PAYMENT_DETAILS,
  TEMPLATE_RENT,
} from '../constants/template-data';
import { TEMPLATE_BODY } from '../constants/template-layout';

export function PaymentReviewScreen({
  onConfirm,
  overlay,
  banner,
}: {
  onConfirm: () => void;
  overlay?: ReactNode;
  banner?: ReactNode;
}) {
  return (
    <TemplateScreen
      bodyClassName={TEMPLATE_BODY.flush}
      overlay={overlay}
      banner={banner}
      topBar={<TemplatePageBar title="Confirm payment" />}>
      <PaymentReview
        amountLabel={`To ${TEMPLATE_MARCO.name}`}
        whole={TEMPLATE_RENT.whole}
        decimals={TEMPLATE_RENT.decimals}
        recipient={{
          name: TEMPLATE_MARCO.name,
          account: TEMPLATE_MARCO.account,
          initials: TEMPLATE_MARCO.initials,
          result: 'match',
          message: 'Name matches the account',
        }}
        details={TEMPLATE_PAYMENT_DETAILS}
        onConfirm={onConfirm}
      />
    </TemplateScreen>
  );
}
