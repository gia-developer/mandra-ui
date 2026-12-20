import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import { DOCS_LABELS } from '../../constants/docs-content';
import { useNavSections } from '../../hooks/use-nav-sections';

export function DocsSectionTabs() {
  const { sections, activeSection } = useNavSections();

  return (
    <View
      role="navigation"
      aria-label={DOCS_LABELS.sections}
      className="hidden h-full flex-row md:flex">
      {sections.map((section) => {
        const active = section.id === activeSection.id;
        return (
          <Link key={section.id} href={section.href} asChild>
            <Pressable
              accessibilityRole="link"
              aria-current={active ? 'page' : undefined}
              className="h-full justify-center px-3 web:hover:opacity-80">
              <Text variant="sm-medium" tone={active ? 'default' : 'muted'}>
                {section.title}
              </Text>
              <View
                className={cn(
                  'absolute bottom-0 left-3 right-3 h-0.5 rounded-full',
                  active ? 'bg-primary' : 'bg-transparent'
                )}
              />
            </Pressable>
          </Link>
        );
      })}
    </View>
  );
}
