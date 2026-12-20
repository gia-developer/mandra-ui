import { createContext, useContext } from 'react';

export type SpecimenTabsValue = {
  activeLabel: string | null;
  showLabel: boolean;
};

export const SpecimenTabsContext = createContext<SpecimenTabsValue>({
  activeLabel: null,
  showLabel: true,
});

export const useSpecimenTabs = () => useContext(SpecimenTabsContext);
