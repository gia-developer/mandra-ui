import { createContext, useContext } from 'react';

import type { CardContextValue } from './card.types';

export const CardContext = createContext<CardContextValue>({ variant: 'default', size: 'default' });

export const useCardContext = () => useContext(CardContext);
