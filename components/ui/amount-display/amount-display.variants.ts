import { cva } from 'class-variance-authority';

export const amountDisplayVariants = cva('gap-1', {
  variants: {
    align: {
      left: 'items-start',
      center: 'items-center',
    },
  },
  defaultVariants: {
    align: 'left',
  },
});
