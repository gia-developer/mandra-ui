export type AgentStatus = 'verified' | 'unverified' | 'paused' | 'revoked';

export type AgentIdentityLayout = 'row' | 'stacked';

export type AgentIdentityProps = {
  name: string;
  company: string;
  status: AgentStatus;
  layout?: AgentIdentityLayout;
  statusLabel?: string;
  className?: string;
};
