import type { VariantProps } from 'class-variance-authority';

import type { progressIndicatorVariants } from './progress.variants';

export type ProgressProps = VariantProps<typeof progressIndicatorVariants> & {
  value: number;
  accessibilityLabel?: string;
  className?: string;
};
