import type { VariantProps } from 'class-variance-authority';
import type { ViewProps } from 'react-native';

import type { skeletonVariants } from './skeleton.variants';

export type SkeletonProps = ViewProps &
  VariantProps<typeof skeletonVariants> & {
    animated?: boolean;
    className?: string;
  };
