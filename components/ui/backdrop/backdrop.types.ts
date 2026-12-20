import type { ReactNode } from 'react';

import type { ThemeToken } from '@/theme';

export type BackdropGlow = 'top' | 'bottom';

export type BackdropFormat = 'screen' | 'post';

export type BackdropEllipse = {
  x: number;
  y: number;
  width: number;
  height: number;
  token: Extract<ThemeToken, 'glowPrimary' | 'glowAgent'>;
  opacity: number;
};

export type BackdropLayout = {
  width: number;
  height: number;
  ellipses: BackdropEllipse[];
};

export type BackdropProps = {
  children?: ReactNode;
  className?: string;
  contentClassName?: string;
} & ({ format?: 'screen'; glow?: BackdropGlow } | { format: 'post'; glow?: 'bottom' });
