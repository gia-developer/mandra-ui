export const TONE_TEXT_CLASS = {
  default: 'text-foreground',
  muted: 'text-muted-foreground',
  primary: 'text-primary-text',
  success: 'text-success-text',
  warning: 'text-warning-text',
  destructive: 'text-destructive-text',
  info: 'text-info-text',
  agent: 'text-agent-text',
  inverse: 'text-inverse-foreground',
} as const;

export type Tone = keyof typeof TONE_TEXT_CLASS;
