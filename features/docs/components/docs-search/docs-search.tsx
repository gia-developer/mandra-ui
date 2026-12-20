import { useRouter } from 'expo-router';
import { Search } from 'lucide-react-native';
import { useCallback, useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';

import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/organisms/dialog';
import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';

import { DOCS_LABELS } from '../../constants/docs-content';
import { useNavSections } from '../../hooks/use-nav-sections';
import { useSearchShortcut } from '../../hooks/use-search-shortcut';
import { buildSearchIndex, searchDocs, type SearchResult } from '../../utils/search';
import { IconButton } from '../icon-button';
import { DocsSearchResults } from './docs-search-results';

export function DocsSearch() {
  const router = useRouter();
  const { sections } = useNavSections();
  const index = useMemo(() => buildSearchIndex(sections), [sections]);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const results = useMemo(() => searchDocs(index, query), [index, query]);

  const openSearch = useCallback(() => {
    setQuery('');
    setActiveIndex(0);
    setOpen(true);
  }, []);
  useSearchShortcut(openSearch);

  const select = (result: SearchResult) => {
    setOpen(false);
    router.push(result.item.href);
  };

  const handleQuery = (value: string) => {
    setQuery(value);
    setActiveIndex(0);
  };

  const handleKey = (key: string) => {
    if (key === 'ArrowDown') setActiveIndex((current) => Math.min(current + 1, results.length - 1));
    if (key === 'ArrowUp') setActiveIndex((current) => Math.max(current - 1, 0));
  };

  return (
    <>
      <IconButton
        icon={Search}
        label={DOCS_LABELS.search}
        onPress={openSearch}
        className="md:hidden"
      />
      <Pressable
        role="button"
        aria-label={DOCS_LABELS.search}
        onPress={openSearch}
        className="hidden h-9 w-48 flex-row items-center gap-2 rounded-full border border-border bg-card px-3 web:hover:bg-accent md:flex">
        <Icon as={Search} size="sm" tone="muted" />
        <Text variant="sm-normal" tone="muted" className="flex-1" numberOfLines={1}>
          {DOCS_LABELS.searchTrigger}
        </Text>
        <View className="rounded-md border border-border px-1.5">
          <Text variant="xs-medium" tone="muted">
            {DOCS_LABELS.searchShortcut}
          </Text>
        </View>
      </Pressable>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-[32rem] max-w-[90vw] gap-4">
          <DialogHeader>
            <DialogTitle>{DOCS_LABELS.search}</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <Input
              autoFocus
              leadingIcon={Search}
              value={query}
              onChangeText={handleQuery}
              placeholder={DOCS_LABELS.searchPlaceholder}
              aria-label={DOCS_LABELS.searchPlaceholder}
              inputMode="search"
              onKeyPress={(event) => handleKey(event.nativeEvent.key)}
              onSubmitEditing={() => results[activeIndex] && select(results[activeIndex])}
            />
            <DocsSearchResults results={results} activeIndex={activeIndex} onSelect={select} />
          </DialogBody>
        </DialogContent>
      </Dialog>
    </>
  );
}
