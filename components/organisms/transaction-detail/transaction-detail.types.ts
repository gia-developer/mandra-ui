import type { AgentStatus } from '@/components/ui/agent-identity';
import type { AvatarProps } from '@/components/ui/avatar';
import type { ButtonVariant } from '@/components/ui/button';
import type { ActionConfig } from '@/types/action';

export type TransactionStatus = 'sent' | 'received' | 'reverted' | 'failed';

export type TransactionDetailRow = {
  label: string;
  value: string;
};

export type TransactionPaidBy = {
  label: string;
  name: string;
  company: string;
  status: AgentStatus;
};

export type TransactionDetailProps = {
  status: TransactionStatus;
  avatar: AvatarProps;
  amountLabel: string;
  whole: string;
  decimals?: string;
  details: TransactionDetailRow[];
  statusLabel?: string;
  notice?: { title: string; description: string };
  paidBy?: TransactionPaidBy;
  action?: ActionConfig & { variant?: ButtonVariant };
  loading?: false;
  className?: string;
};

export type TransactionDetailLoadingProps = {
  loading: true;
  rows?: number;
  className?: string;
};
