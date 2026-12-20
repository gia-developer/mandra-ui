import { cva } from 'class-variance-authority';

export const skeletonVariants = cva('bg-muted', {
  variants: {
    shape: {
      line: 'h-4 w-40 rounded-full',
      circle: 'h-10 w-10 rounded-full',
      block: 'h-24 w-80 max-w-full rounded-2xl',
    },
  },
  defaultVariants: {
    shape: 'line',
  },
});
