import { ArrowLeftRight, CreditCard, House } from 'lucide-react-native';

import type { TabBarItemValue } from '@/components/organisms/tab-bar';

import type { TemplateDestination, TemplateTabValue } from '../types/templates.types';
import { TEMPLATE_FLOW } from './template-flows';

export const TEMPLATE_TAB_ITEMS: TabBarItemValue[] = [
  { value: 'home', label: 'Home', icon: House },
  { value: 'activity', label: 'Activity', icon: ArrowLeftRight },
  { value: 'agents', label: 'Agents', type: 'orb' },
  { value: 'cards', label: 'Cards', icon: CreditCard },
];

export const TEMPLATE_TAB_DESTINATION: Partial<Record<TemplateTabValue, TemplateDestination>> = {
  home: { flow: TEMPLATE_FLOW.homeAndBalance },
  activity: { flow: TEMPLATE_FLOW.history },
  agents: { flow: TEMPLATE_FLOW.agentControl },
  cards: { flow: TEMPLATE_FLOW.cards },
};

export const TEMPLATE_TAB_LABEL = 'Main';
