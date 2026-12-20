import { ChartPie, CreditCard, House, User } from 'lucide-react-native';
import { useState } from 'react';

import { TabBar, type TabBarItemValue } from '@/components/organisms/tab-bar';
import { Backdrop } from '@/components/ui/backdrop';

import { DocsSpecimen } from '../../../components/docs-specimen';

const ITEMS: TabBarItemValue[] = [
  { value: 'home', label: 'Home', icon: House },
  { value: 'cards', label: 'Cards', icon: CreditCard },
  { value: 'agent', label: 'Agent', type: 'orb' },
  { value: 'insights', label: 'Insights', icon: ChartPie },
  { value: 'profile', label: 'Profile', icon: User },
];

export function TabBarExample() {
  const [value, setValue] = useState('home');

  return (
    <Backdrop glow="bottom" className="w-full max-w-sm" contentClassName="p-4">
      <DocsSpecimen label="Interactive, tap a tab" fill>
        <TabBar items={ITEMS} value={value} onValueChange={setValue} />
      </DocsSpecimen>
    </Backdrop>
  );
}
