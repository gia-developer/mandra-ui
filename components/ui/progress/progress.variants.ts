import { cva } from 'class-variance-authority';

export const progressIndicatorVariants = cva('h-full rounded-full', {
  variants: {
    variant: {
      default: 'bg-primary-solid',
      success: 'bg-success-solid',
      warning: 'bg-warning-solid',
      destructive: 'bg-destructive-solid',
      agent: 'bg-agent-solid',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});
