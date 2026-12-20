import { cva } from 'class-variance-authority';

export const labelVariants = cva('flex-row items-center gap-1 self-start web:cursor-default', {
  variants: {
    disabled: {
      true: 'opacity-50 web:cursor-not-allowed',
      false: '',
    },
  },
  defaultVariants: {
    disabled: false,
  },
});
