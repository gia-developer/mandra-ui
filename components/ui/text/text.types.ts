import type { VariantProps } from 'class-variance-authority';
import type { TextProps as NativeTextProps } from 'react-native';

import type { textVariants } from './text.variants';

export type TextProps = NativeTextProps &
  VariantProps<typeof textVariants> & {
    asChild?: boolean;
    className?: string;
  };
