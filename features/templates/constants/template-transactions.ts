import { TEMPLATE_MARCO, TEMPLATE_RENT } from './template-data';

export const TEMPLATE_RENT_DETAILS = [
  { label: 'To', value: TEMPLATE_MARCO.name },
  { label: 'Date', value: TEMPLATE_RENT.date },
  { label: 'Reference', value: TEMPLATE_RENT.reference },
  { label: 'Transaction ID', value: TEMPLATE_RENT.transactionId },
];

export const TEMPLATE_RENT_TRANSACTION = {
  avatar: { type: 'initials', initials: TEMPLATE_MARCO.initials } as const,
  amountLabel: `To ${TEMPLATE_MARCO.name}`,
  whole: `−${TEMPLATE_RENT.whole}`,
  decimals: TEMPLATE_RENT.decimals,
  details: TEMPLATE_RENT_DETAILS,
};
