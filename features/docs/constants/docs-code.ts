import { Platform } from 'react-native';
import type { Tone } from '@/theme';

export const CODE_FONT_FAMILY = Platform.select({
  web: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
  ios: 'Menlo',
  default: 'monospace',
});

export const COPIED_RESET_MS = 2000;

export const CODE_LANGUAGE = 'tsx';

export const CODE_TOKEN_TONE: Record<string, Tone> = {
  keyword: 'primary',
  boolean: 'primary',
  string: 'success',
  'template-string': 'success',
  'attr-value': 'success',
  'class-name': 'info',
  'maybe-class-name': 'info',
  builtin: 'info',
  'attr-name': 'warning',
  property: 'warning',
  number: 'warning',
  function: 'agent',
  punctuation: 'muted',
  operator: 'muted',
  comment: 'muted',
};
