import type { ActionConfig } from '@/types/action';

export type ToastVariant = 'default' | 'success' | 'destructive' | 'agent';

export type ToastProps = {
  variant?: ToastVariant;
  title: string;
  description?: string;
  action?: ActionConfig;
  className?: string;
};
