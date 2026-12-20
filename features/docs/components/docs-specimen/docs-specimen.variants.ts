import { cva } from 'class-variance-authority';

export const docsSpecimenVariants = cva('gap-2', {
  variants: {
    fill: {
      true: 'w-full items-stretch',
      false: 'items-center',
    },
  },
  defaultVariants: {
    fill: false,
  },
});
