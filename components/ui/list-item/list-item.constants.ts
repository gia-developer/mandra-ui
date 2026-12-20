import type { BadgeVariant } from '@/components/ui/badge';
import type { IconSize, Tone, TypographyVariant } from '@/theme';

import type { ListItemAmountStatus } from './list-item.types';

export const LIST_ITEM_TITLE_VARIANT: TypographyVariant = 'base-medium';

export const LIST_ITEM_SUBTITLE_VARIANT: TypographyVariant = 'sm-normal';

export const LIST_ITEM_AMOUNT_VARIANT: TypographyVariant = 'base-medium';

export const LIST_ITEM_CHEVRON_SIZE: IconSize = 'default';

export const LIST_ITEM_AMOUNT_TONE: Record<ListItemAmountStatus, Tone> = {
  sent: 'default',
  received: 'success',
  reversed: 'muted',
  failed: 'muted',
  pending: 'default',
};

export const LIST_ITEM_STATUS_BADGE: Partial<
  Record<ListItemAmountStatus, { label: string; variant: BadgeVariant }>
> = {
  reversed: { label: 'Reversed', variant: 'warning' },
  failed: { label: 'Failed', variant: 'destructive' },
  pending: { label: 'Pending', variant: 'secondary' },
};
