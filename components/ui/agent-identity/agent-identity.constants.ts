import type { BadgeVariant } from '@/components/ui/badge';
import type { OrbSize } from '@/components/ui/orb';
import type { TypographyVariant } from '@/theme';

import type { AgentIdentityLayout, AgentStatus } from './agent-identity.types';

export const AGENT_STATUS_BADGE: Record<AgentStatus, { label: string; variant: BadgeVariant }> = {
  verified: { label: 'Verified', variant: 'success' },
  unverified: { label: 'Unverified', variant: 'warning' },
  paused: { label: 'Paused', variant: 'secondary' },
  revoked: { label: 'Revoked', variant: 'destructive' },
};

export const AGENT_INACTIVE_STATUSES: readonly AgentStatus[] = ['paused', 'revoked'];

export const AGENT_NAME_VARIANT: Record<AgentIdentityLayout, TypographyVariant> = {
  row: 'base-medium',
  stacked: 'xl-semibold',
};

export const AGENT_COMPANY_VARIANT: TypographyVariant = 'sm-normal';

export const AGENT_STACKED_ORB_SIZE: OrbSize = 'md';
