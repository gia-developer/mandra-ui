import type { Href } from 'expo-router';
import type { ComponentType } from 'react';

export type DocLayer = 'atom' | 'molecule' | 'organism';

export type DocExample = {
  title: string;
  description?: string;
  previewClassName?: string;
  Preview: ComponentType;
};

export type DocSpecimenSource = {
  label: string;
  code: string;
};

export type DocEntry = {
  slug: string;
  title: string;
  description: string;
  layer: DocLayer;
  examples: DocExample[];
};

export type DocSectionId = 'get-started' | 'components' | 'patterns' | 'templates';

export type NavItem = {
  title: string;
  path: string;
  href: Href;
  available: boolean;
  locked: boolean;
  description?: string;
};

export type NavGroup = {
  title: string;
  items: NavItem[];
};

export type NavSection = {
  id: DocSectionId;
  title: string;
  path: string;
  href: Href;
  groups: NavGroup[];
};

export type NavGroupConfig = {
  title: string;
  items: readonly string[];
};

export type NavSectionConfig = {
  id: DocSectionId;
  title: string;
  groups: readonly NavGroupConfig[];
};

export type TocItem = {
  id: string;
  title: string;
};
