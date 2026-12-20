import type { NavItem, NavSection } from '../types/docs.types';

export type SearchResult = {
  item: NavItem;
  section: string;
  group: string;
};

export const buildSearchIndex = (sections: NavSection[]): SearchResult[] =>
  sections.flatMap((section) =>
    section.groups.flatMap((group) =>
      group.items
        .filter((item) => item.available)
        .map((item) => ({ item, section: section.title, group: group.title }))
    )
  );

const score = (result: SearchResult, query: string) => {
  const title = result.item.title.toLowerCase();
  if (title.startsWith(query)) return 3;
  if (title.includes(query)) return 2;
  if (result.group.toLowerCase().includes(query)) return 1;
  if (result.item.description?.toLowerCase().includes(query)) return 0.5;
  return 0;
};

export const searchDocs = (index: SearchResult[], rawQuery: string) => {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return index;
  return index
    .map((result) => ({ result, value: score(result, query) }))
    .filter(({ value }) => value > 0)
    .sort((a, b) => b.value - a.value)
    .map(({ result }) => result);
};
