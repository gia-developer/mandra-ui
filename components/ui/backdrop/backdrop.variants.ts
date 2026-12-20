import { cva } from 'class-variance-authority';

export const backdropVariants = cva('overflow-hidden bg-background', {
  variants: {
    format: {
      screen: 'rounded-3xl border border-border',
      post: '',
    },
  },
  defaultVariants: {
    format: 'screen',
  },
});
