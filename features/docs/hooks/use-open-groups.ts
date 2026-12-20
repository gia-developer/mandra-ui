import { useCallback, useState } from 'react';

import type { NavSection } from '../types/docs.types';

const ALWAYS_OPEN = new Set(['get-started', 'templates']);

const activeGroupTitle = (section: NavSection, activeHref: string) =>
  section.groups.find((group) => group.items.some((item) => item.path === activeHref))?.title;

export function useOpenGroups(section: NavSection, activeHref: string) {
  const [toggled, setToggled] = useState<Record<string, boolean>>({});
  const activeGroup = activeGroupTitle(section, activeHref);

  const isOpen = useCallback(
    (title: string) =>
      ALWAYS_OPEN.has(section.id) || (toggled[`${section.id}/${title}`] ?? title === activeGroup),
    [toggled, section.id, activeGroup]
  );

  const toggle = useCallback(
    (title: string) =>
      setToggled((current) => {
        const key = `${section.id}/${title}`;
        return { ...current, [key]: !(current[key] ?? title === activeGroup) };
      }),
    [section.id, activeGroup]
  );

  return { isOpen, toggle };
}
