import type { ReactNode } from 'react';

export type DialogRootProps = {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: ReactNode;
};

export type DialogSlotProps = {
  asChild?: boolean;
  children: ReactNode;
};

export type InlineDialogContentProps = {
  role: 'dialog' | 'alertdialog';
  dismissible: boolean;
  hostName: string;
  className: string;
  overlayClassName?: string;
  children: ReactNode;
};
