import { Pressable, View } from 'react-native';

import { Text } from '@/components/ui/text';

import { DOCS_LABELS } from '../../constants/docs-content';
import { scrollToAnchor } from '../../utils/scroll';
import { useDocsToc } from './docs-toc.context';

export function DocsToc() {
  const { items } = useDocsToc();

  if (items.length < 2) {
    return null;
  }

  return (
    <View
      role="navigation"
      aria-label={DOCS_LABELS.onThisPage}
      className="hidden w-56 gap-2 self-start px-6 py-12 web:sticky web:top-0 xl:flex">
      <Text variant="xs-semibold">{DOCS_LABELS.onThisPage}</Text>
      {items.map((item) => (
        <Pressable
          key={item.id}
          accessibilityRole="link"
          onPress={() => scrollToAnchor(item.id)}
          className="min-h-8 justify-center web:hover:opacity-80">
          <Text variant="sm-normal" tone="muted">
            {item.title}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
