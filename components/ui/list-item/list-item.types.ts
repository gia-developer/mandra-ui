import type { AvatarProps } from '@/components/ui/avatar';

export type ListItemAmountStatus = 'sent' | 'received' | 'reversed' | 'failed' | 'pending';

export type ListItemTrailing =
  | { type: 'none' }
  | { type: 'chevron' }
  | { type: 'amount'; amount: string; status: ListItemAmountStatus };

export type ListItemProps = {
  title: string;
  subtitle?: string;
  avatar: AvatarProps;
  trailing?: ListItemTrailing;
  agentLabel?: string;
  separator?: boolean;
  onPress?: () => void;
  className?: string;
};
