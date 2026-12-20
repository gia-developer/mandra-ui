import type { PermissionExpiryState } from '@/components/ui/permission-expiry';
import type { LimitRowProps } from '@/components/ui/limit-row';
import type { ActionConfig } from '@/types/action';

export type AgentPermissionsStatus = 'active' | 'paused' | 'revoked';

export type AgentPermissionsProps = {
  status: AgentPermissionsStatus;
  name: string;
  company: string;
  expiry?: { title: string; description?: string; state?: PermissionExpiryState };
  showIdentity?: boolean;
  limits: Omit<LimitRowProps, 'separator' | 'className'>[];
  toggleAction?: ActionConfig;
  revokeAction?: ActionConfig;
  revokedNotice: { title: string; description: string };
  reconnectAction?: ActionConfig;
  loading?: false;
  className?: string;
};

export type AgentPermissionsLoadingProps = {
  loading: true;
  rows?: number;
  className?: string;
};
