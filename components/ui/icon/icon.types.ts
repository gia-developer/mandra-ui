import type { VariantProps } from 'class-variance-authority';
import type { LucideIcon, LucideProps } from 'lucide-react-native';

import type { IconSize } from '@/theme';

import type { iconVariants } from './icon.variants';

export type IconBaseProps = LucideProps & {
  as: LucideIcon;
};

export type IconProps = Omit<LucideProps, 'size'> &
  VariantProps<typeof iconVariants> & {
    as: LucideIcon;
    size?: IconSize;
    spinning?: boolean;
    className?: string;
  };
