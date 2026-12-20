import { Check, type LucideIcon } from 'lucide-react-native';

import type { BadgeVariant } from '@/components/ui/badge';

import type { AgentApprovalState } from './agent-approval-card.types';

export const AGENT_APPROVAL_RESULT: Partial<
  Record<AgentApprovalState, { label: string; badge: BadgeVariant; icon?: LucideIcon }>
> = {
  approved: { label: 'Approved', badge: 'success', icon: Check },
  declined: { label: 'Declined', badge: 'destructive' },
};
