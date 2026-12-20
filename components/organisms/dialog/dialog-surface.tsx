import * as DialogPrimitive from '@rn-primitives/dialog';
import type { ReactNode } from 'react';
import { StyleSheet } from 'react-native';

import { useThemeColors } from '@/hooks/use-theme-colors';

import { useDialogPortal } from './dialog-portal.context';
import { InlineDialogContent } from './inline-dialog';

export type DialogSurfaceProps = {
  overlayClassName: string;
  contentClassName: string;
  children: ReactNode;
};

export function DialogSurface({
  overlayClassName,
  contentClassName,
  children,
}: DialogSurfaceProps) {
  const colors = useThemeColors();
  const { inline, hostName } = useDialogPortal();

  if (inline && hostName) {
    return (
      <InlineDialogContent
        role="dialog"
        dismissible
        hostName={hostName}
        className={contentClassName}
        overlayClassName={overlayClassName}>
        {children}
      </InlineDialogContent>
    );
  }

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay style={StyleSheet.absoluteFill} className={overlayClassName}>
        <DialogPrimitive.Content
          className={contentClassName}
          style={{ boxShadow: `0px 25px 50px -12px ${colors.shadow}` }}>
          {children}
        </DialogPrimitive.Content>
      </DialogPrimitive.Overlay>
    </DialogPrimitive.Portal>
  );
}
