import { cva } from 'class-variance-authority';

import { TONE_TEXT_CLASS, TYPOGRAPHY } from '@/theme';

import { DEFAULT_TEXT_VARIANT } from './text.constants';

export const textVariants = cva('', {
  variants: {
    variant: TYPOGRAPHY,
    tone: TONE_TEXT_CLASS,
  },
  defaultVariants: {
    variant: DEFAULT_TEXT_VARIANT,
    tone: 'default',
  },
});
