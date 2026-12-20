import { createContext, useContext } from 'react';

export type InlineDialogValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  titleId: string;
  descriptionId: string;
};

export const InlineDialogContext = createContext<InlineDialogValue | null>(null);

export const useInlineDialog = () => {
  const context = useContext(InlineDialogContext);
  if (!context) {
    throw new Error('Inline dialog parts must be rendered inside a Dialog or AlertDialog');
  }
  return context;
};
