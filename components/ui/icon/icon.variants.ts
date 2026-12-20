import { cva } from 'class-variance-authority';

import { TONE_TEXT_CLASS } from '@/theme';

export const iconVariants = cva('shrink-0', {
  variants: {
    tone: TONE_TEXT_CLASS,
  },
  defaultVariants: {
    tone: 'default',
  },
});
