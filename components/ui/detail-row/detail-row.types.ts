import type { BadgeVariant } from '@/components/ui/badge';

export type DetailRowProps = {
  label: string;
  value: string;
  badge?: BadgeVariant;
  separator?: boolean;
  className?: string;
};
