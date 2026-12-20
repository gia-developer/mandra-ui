import type { SearchResult } from '../../utils/search';

export type DocsSearchResultsProps = {
  results: SearchResult[];
  activeIndex: number;
  onSelect: (result: SearchResult) => void;
};
