import type { ComponentType, ReactNode } from 'react';

import type { ButtonVariant } from '@/components/ui/button';

export type TemplateScreenDef = {
  slug: string;
  number: string;
  title: string;
  Component: ComponentType;
};

export type TemplateFlowDef = {
  slug: string;
  number: number;
  title: string;
  description: string;
  screens: TemplateScreenDef[];
};

export type TemplateNav = {
  go: (screen: string) => void;
  goTo: (flow: string, screen?: string) => void;
  back: () => void;
};

export type TemplateDestination = {
  flow: string;
  screen?: string;
};

export type TemplateScreenProps = {
  banner?: ReactNode;
  toast?: ReactNode;
  header?: ReactNode;
  topBar?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  tabBar?: ReactNode;
  overlay?: ReactNode;
  background?: ReactNode;
  bodyClassName?: string;
};

export type TemplateTabValue = 'home' | 'activity' | 'agents' | 'cards';

export type TemplateTabBarProps = {
  value: TemplateTabValue;
};

export type TemplatePageBarProps = {
  title: string;
  action?: 'more';
  back?: boolean;
};

export type TemplateAction = {
  label: string;
  variant?: ButtonVariant;
  onPress?: () => void;
  disabled?: boolean;
};

export type TemplateActionsProps = {
  actions: TemplateAction[];
};

export type TemplateSheetProps = {
  title: string;
  description?: string;
  showClose?: boolean;
  children: ReactNode;
  actions: TemplateAction[];
};

export type TemplateAlertDialogProps = {
  title: string;
  description: string;
  primary: TemplateAction;
  secondary: TemplateAction;
};
