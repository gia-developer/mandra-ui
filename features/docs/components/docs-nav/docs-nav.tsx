import { View } from 'react-native';

import { useOpenGroups } from '../../hooks/use-open-groups';
import { DocsNavGroup } from './docs-nav-group';
import type { DocsNavProps } from './docs-nav.types';

export function DocsNav({ section, activeHref }: DocsNavProps) {
  const { isOpen, toggle } = useOpenGroups(section, activeHref);

  return (
    <View role="navigation" aria-label={section.title} className="gap-2">
      {section.groups.map((group) => (
        <DocsNavGroup
          key={group.title}
          group={group}
          activeHref={activeHref}
          open={isOpen(group.title)}
          onToggle={() => toggle(group.title)}
        />
      ))}
    </View>
  );
}
