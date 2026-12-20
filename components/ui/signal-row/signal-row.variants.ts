import { cva } from 'class-variance-authority';

export const signalIconVariants = cva('', {
  variants: {
    risk: {
      low: 'text-risk-low-text',
      medium: 'text-risk-medium-text',
      high: 'text-risk-high-text',
    },
  },
  defaultVariants: {
    risk: 'low',
  },
});
