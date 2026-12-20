import { cva } from 'class-variance-authority';

export const alertVariants = cva('w-full flex-row items-start gap-3 rounded-2xl p-4', {
  variants: {
    variant: {
      default: 'bg-info-muted',
      agent: 'bg-agent-muted',
      'risk-low': 'bg-risk-low-muted',
      'risk-medium': 'bg-risk-medium-muted',
      'risk-high': 'bg-risk-high-muted',
      warning: 'bg-warning-muted',
      destructive: 'bg-destructive-muted',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const alertAccentVariants = cva('', {
  variants: {
    variant: {
      default: 'text-info-text',
      agent: 'text-agent-text',
      'risk-low': 'text-risk-low-text',
      'risk-medium': 'text-risk-medium-text',
      'risk-high': 'text-risk-high-text',
      warning: 'text-warning-text',
      destructive: 'text-destructive-text',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});
