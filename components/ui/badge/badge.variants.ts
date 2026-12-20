import { cva } from 'class-variance-authority';

export const badgeVariants = cva('h-6 flex-row items-center gap-1 self-start rounded-full px-2.5', {
  variants: {
    variant: {
      default: 'bg-primary',
      secondary: 'bg-secondary',
      outline: 'border border-input',
      destructive: 'bg-destructive-muted',
      success: 'bg-success-muted',
      warning: 'bg-warning-muted',
      info: 'bg-info-muted',
      agent: 'gap-1.5 bg-agent-muted pl-1.5',
      'risk-low': 'bg-risk-low-muted',
      'risk-medium': 'bg-risk-medium-muted',
      'risk-high': 'bg-risk-high-muted',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const badgeTextVariants = cva('', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      secondary: 'text-secondary-foreground',
      outline: 'text-foreground',
      destructive: 'text-destructive-text',
      success: 'text-success-text',
      warning: 'text-warning-text',
      info: 'text-info-text',
      agent: 'text-agent-text',
      'risk-low': 'text-risk-low-text',
      'risk-medium': 'text-risk-medium-text',
      'risk-high': 'text-risk-high-text',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});
