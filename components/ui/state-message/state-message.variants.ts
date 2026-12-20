import { cva } from 'class-variance-authority';

export const stateMessageIconVariants = cva('h-16 w-16 items-center justify-center rounded-full', {
  variants: {
    variant: {
      empty: 'bg-muted',
      error: 'bg-destructive-muted',
      offline: 'bg-warning-muted',
      'payment-failed': 'bg-destructive-muted',
      success: 'bg-success-muted',
    },
  },
  defaultVariants: {
    variant: 'empty',
  },
});
