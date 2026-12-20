import { EllipsisVertical } from 'lucide-react-native';

import { TopBar } from '@/components/organisms/top-bar';

import { TEMPLATE_LABELS } from '../../constants/template-labels';
import { useTemplateNav } from '../../context/template-nav.context';
import type { TemplatePageBarProps } from '../../types/templates.types';

const noop = () => {};

export function TemplatePageBar({ title, action, back = true }: TemplatePageBarProps) {
  const nav = useTemplateNav();

  return (
    <TopBar
      variant="page"
      title={title}
      onBack={back ? nav.back : undefined}
      action={
        action === 'more'
          ? { icon: EllipsisVertical, accessibilityLabel: TEMPLATE_LABELS.more, onPress: noop }
          : undefined
      }
    />
  );
}
