import { cva } from 'class-variance-authority';

export const cardVariants = cva('w-full overflow-hidden border border-border bg-card', {
  variants: {
    size: {
      default: 'rounded-2xl',
      lg: 'rounded-3xl',
    },
  },
  defaultVariants: {
    size: 'default',
  },
});

export const cardContentVariants = cva('w-full', {
  variants: {
    size: {
      default: 'gap-4 p-4',
      lg: 'gap-5 p-5',
    },
  },
  defaultVariants: {
    size: 'default',
  },
});

export const cardBackdropClassName = 'min-h-40 w-full';

export const cardPlaceholderClassName =
  'h-20 w-full items-center justify-center rounded-lg bg-muted';
