import type { AgentIdentityProps } from '@/components/ui/agent-identity';
import type { ActionConfig } from '@/types/action';

export type AgentApprovalState = 'pending' | 'needs-auth' | 'approved' | 'declined';

export type AgentApprovalDetail = {
  label: string;
  value: string;
};

export type AgentApprovalCardProps = {
  state: AgentApprovalState;
  agent: Omit<AgentIdentityProps, 'layout' | 'className'>;
  amountLabel: string;
  whole: string;
  decimals?: string;
  details: AgentApprovalDetail[];
  approveAction?: ActionConfig;
  declineAction?: ActionConfig;
  resultText?: string;
  resultLabel?: string;
  className?: string;
};
