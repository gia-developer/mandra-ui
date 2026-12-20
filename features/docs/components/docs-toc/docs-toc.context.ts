import { createContext, useContext } from 'react';

import type { TocItem } from '../../types/docs.types';

export type DocsTocValue = {
  items: TocItem[];
  setItems: (items: TocItem[]) => void;
};

export const DocsTocContext = createContext<DocsTocValue>({ items: [], setItems: () => {} });

export const useDocsToc = () => useContext(DocsTocContext);
