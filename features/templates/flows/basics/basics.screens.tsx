import { TEMPLATE_RENT_TRANSACTION } from '../../constants/template-transactions';
import { useTemplateNav } from '../../context/template-nav.context';
import { HomeScreen } from '../../screens/home-screen';
import { PaymentReviewScreen } from '../../screens/payment-review-screen';
import { TransactionScreen } from '../../screens/transaction-screen';

const noop = () => {};

export function BasicsHomeScreen() {
  return <HomeScreen />;
}

export function BasicsConfirmPaymentScreen() {
  const nav = useTemplateNav();
  return <PaymentReviewScreen onConfirm={() => nav.go('03')} />;
}

export function BasicsTransactionScreen() {
  return (
    <TransactionScreen
      {...TEMPLATE_RENT_TRANSACTION}
      status="sent"
      action={{ label: 'Send again', onPress: noop }}
    />
  );
}
