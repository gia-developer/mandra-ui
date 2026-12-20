import { TabBar } from '@/components/organisms/tab-bar';

import {
  TEMPLATE_TAB_DESTINATION,
  TEMPLATE_TAB_ITEMS,
  TEMPLATE_TAB_LABEL,
} from '../../constants/template-tab-bar';
import { useTemplateNav } from '../../context/template-nav.context';
import type { TemplateTabBarProps, TemplateTabValue } from '../../types/templates.types';

export function TemplateTabBar({ value }: TemplateTabBarProps) {
  const nav = useTemplateNav();

  const handleChange = (next: string) => {
    const destination = TEMPLATE_TAB_DESTINATION[next as TemplateTabValue];
    if (destination && next !== value) {
      nav.goTo(destination.flow, destination.screen);
    }
  };

  return (
    <TabBar
      items={TEMPLATE_TAB_ITEMS}
      value={value}
      onValueChange={handleChange}
      accessibilityLabel={TEMPLATE_TAB_LABEL}
    />
  );
}
