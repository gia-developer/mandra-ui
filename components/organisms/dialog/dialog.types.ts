import type { ReactNode } from 'react';

export type DialogSectionProps = {
  children: ReactNode;
  className?: string;
};

export type DialogTextProps = {
  children: string;
  className?: string;
};

export type DialogHeaderProps = DialogSectionProps & {
  showClose?: boolean;
  closeLabel?: string;
};
