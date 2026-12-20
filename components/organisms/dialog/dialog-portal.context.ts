import { createContext, useContext } from 'react';

export type DialogPortalTarget = {
  hostName?: string;
};

export const DialogPortalContext = createContext<DialogPortalTarget>({});

export const DialogPortalProvider = DialogPortalContext.Provider;

export const useDialogPortal = () => {
  const { hostName } = useContext(DialogPortalContext);
  return { hostName, inline: Boolean(hostName) };
};

export const useDialogPortalTarget = () => useContext(DialogPortalContext);
