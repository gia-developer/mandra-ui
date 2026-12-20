import type { NavGroup, NavItem, NavSection } from '../../types/docs.types';

export type DocsNavProps = {
  section: NavSection;
  activeHref: string;
};

export type DocsNavGroupProps = {
  group: NavGroup;
  activeHref: string;
  open: boolean;
  onToggle: () => void;
};

export type DocsNavItemProps = {
  item: NavItem;
  active: boolean;
};
