import type { VariantProps } from 'class-variance-authority';
import type { LucideIcon } from 'lucide-react-native';
import type { ViewProps } from 'react-native';

import type { badgeVariants } from './badge.variants';

export type BadgeVariant = NonNullable<VariantProps<typeof badgeVariants>['variant']>;

export type BadgeProps = ViewProps & {
  children: string;
  variant?: BadgeVariant;
  icon?: LucideIcon;
  className?: string;
};
