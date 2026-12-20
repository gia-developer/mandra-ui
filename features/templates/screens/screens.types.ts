import type { ReactNode } from 'react';

import type { TemplateTransactionId } from '../hooks/use-template-transactions';
import type { TransactionDetailProps } from '@/components/organisms/transaction-detail';
import type { ScamAlertProps } from '@/components/organisms/scam-alert';
import type { StateMessageVariant } from '@/components/ui/state-message';
import type { ActionConfig } from '@/types/action';

import type { TemplateAction } from '../types/templates.types';

export type TransactionScreenProps = Omit<
  TransactionDetailProps,
  'action' | 'className' | 'loading'
> & {
  action: ActionConfig;
  bodyClassName?: string;
};

export type ActivityScreenProps = {
  query?: string;
  filtered?: boolean;
  sheetOpen?: boolean;
};

export type HomeScreenProps = {
  defaultHidden?: boolean;
  loading?: boolean;
  empty?: boolean;
  recent?: readonly TemplateTransactionId[];
  notice?: ReactNode;
  banner?: ReactNode;
  toast?: ReactNode;
  overlay?: ReactNode;
};

export type StateScreenProps = {
  pageTitle?: string;
  variant: StateMessageVariant;
  title: string;
  description?: string;
  actions: TemplateAction[];
  bodyClassName?: string;
};

export type ScamAlertScreenProps = Pick<
  ScamAlertProps,
  'title' | 'description' | 'signalsTitle' | 'signals'
> & {
  onCancel: () => void;
  onContinue: () => void;
};
