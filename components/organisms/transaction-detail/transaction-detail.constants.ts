import { Check, type LucideIcon } from 'lucide-react-native';

import type { BadgeVariant } from '@/components/ui/badge';

import type { TransactionStatus } from './transaction-detail.types';

export const TRANSACTION_STATUS: Record<
  TransactionStatus,
  { label: string; badge: BadgeVariant; icon?: LucideIcon; notice?: 'warning' | 'destructive' }
> = {
  sent: { label: 'Completed', badge: 'success', icon: Check },
  received: { label: 'Received', badge: 'success', icon: Check },
  reverted: { label: 'Reversed', badge: 'warning', notice: 'warning' },
  failed: { label: 'Failed', badge: 'destructive', notice: 'destructive' },
};

export const TRANSACTION_DETAIL_SKELETON_ROWS = 4;
