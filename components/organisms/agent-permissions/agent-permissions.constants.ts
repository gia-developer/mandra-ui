import type { AgentStatus } from '@/components/ui/agent-identity';

import type { AgentPermissionsStatus } from './agent-permissions.types';

export const AGENT_PERMISSIONS_IDENTITY_STATUS: Record<AgentPermissionsStatus, AgentStatus> = {
  active: 'verified',
  paused: 'paused',
  revoked: 'revoked',
};

export const AGENT_PERMISSIONS_SKELETON_ROWS = 3;

export const AGENT_PERMISSIONS_IDENTITY_CARD = 'items-center gap-0 px-6 py-[31px]';

export const AGENT_PERMISSIONS_LIMITS_CARD = 'gap-0 px-0 py-1';
