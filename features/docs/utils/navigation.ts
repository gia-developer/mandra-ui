import { EDITION } from '@/constants/edition';
import { findFlow } from '@/features/templates';
import { toSlug } from '@/lib/string';

import { DOCS_INTRODUCTION, DOCS_NAVIGATION } from '../constants/docs-navigation';
import { DOCS_HOME_ROUTE, DOCS_TEMPLATES_ROUTE } from '../constants/docs-routes';
import type { DocEntry, NavItem, NavSection, NavSectionConfig } from '../types/docs.types';
import { componentHref, componentPath, templateHref, templatePath } from './routes';

const isLocked = (available: boolean) => !available && EDITION === 'open';

const buildItem = (
  section: NavSectionConfig,
  title: string,
  entries: Map<string, DocEntry>
): NavItem => {
  if (title === DOCS_INTRODUCTION) {
    return { title, path: DOCS_HOME_ROUTE, href: DOCS_HOME_ROUTE, available: true, locked: false };
  }
  if (section.id === 'templates') {
    const flow = findFlow(toSlug(title));
    return {
      title,
      path: flow ? templatePath(flow.slug) : `${DOCS_TEMPLATES_ROUTE}#${toSlug(title)}`,
      href: flow ? templateHref(flow.slug) : DOCS_TEMPLATES_ROUTE,
      available: Boolean(flow),
      locked: isLocked(Boolean(flow)),
      description: flow?.description,
    };
  }
  const slug = toSlug(title);
  const entry = entries.get(slug);
  return {
    title,
    path: componentPath(slug),
    href: componentHref(slug),
    available: Boolean(entry),
    locked: isLocked(Boolean(entry)),
    description: entry?.description,
  };
};

const sectionLanding = (section: NavSectionConfig, items: NavItem[]) => {
  if (section.id === 'templates') {
    return { path: DOCS_TEMPLATES_ROUTE, href: DOCS_TEMPLATES_ROUTE };
  }
  const first = items.find((item) => item.available) ?? items[0];
  return { path: first.path, href: first.href };
};

export const buildNavSections = (docEntries: readonly DocEntry[]): NavSection[] => {
  const entries = new Map(docEntries.map((entry) => [entry.slug, entry]));
  return DOCS_NAVIGATION.map((section) => {
    const groups = section.groups.map((group) => ({
      title: group.title,
      items: group.items.map((title) => buildItem(section, title, entries)),
    }));
    return {
      id: section.id,
      title: section.title,
      groups,
      ...sectionLanding(
        section,
        groups.flatMap((group) => group.items)
      ),
    };
  });
};

export const sectionItems = (section: NavSection) => section.groups.flatMap((group) => group.items);

export const findActiveSection = (sections: NavSection[], pathname: string) => {
  if (pathname.startsWith(DOCS_TEMPLATES_ROUTE)) {
    return sections.find((section) => section.id === 'templates') ?? sections[0];
  }
  return (
    sections.find((section) => sectionItems(section).some((item) => item.path === pathname)) ??
    sections[0]
  );
};

export const findPager = (section: NavSection, pathname: string) => {
  const items = sectionItems(section).filter((item) => item.available);
  const index = items.findIndex((item) => item.path === pathname);
  if (index === -1) return { previous: undefined, next: undefined };
  return { previous: items[index - 1], next: items[index + 1] };
};
