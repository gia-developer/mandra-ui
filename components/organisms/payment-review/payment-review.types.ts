import type { RecipientCheckProps } from '@/components/ui/recipient-check';

export type PaymentReviewRow = {
  label: string;
  value: string;
};

export type PaymentReviewProps = {
  amountLabel: string;
  whole: string;
  decimals?: string;
  recipient: RecipientCheckProps;
  details: PaymentReviewRow[];
  onConfirm: () => void;
  sending?: boolean;
  className?: string;
};
