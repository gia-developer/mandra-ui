import type { VariantProps } from 'class-variance-authority';
import type { ViewProps } from 'react-native';

import type { separatorVariants } from './separator.variants';

export type SeparatorProps = ViewProps &
  VariantProps<typeof separatorVariants> & {
    decorative?: boolean;
    className?: string;
  };
