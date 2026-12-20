import { createContext, useContext } from 'react';

import type { TemplateNav } from '../types/templates.types';

const noop = () => {};

export const TemplateNavContext = createContext<TemplateNav>({
  go: noop,
  goTo: noop,
  back: noop,
});

export const TemplateNavProvider = TemplateNavContext.Provider;

export const useTemplateNav = () => useContext(TemplateNavContext);
