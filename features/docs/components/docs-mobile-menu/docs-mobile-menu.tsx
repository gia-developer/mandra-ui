import { X } from 'lucide-react-native';
import { useState } from 'react';
import { Modal, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Logo } from '@/components/ui/logo';
import { Tabs } from '@/components/ui/tabs';

import { DOCS_LABELS } from '../../constants/docs-content';
import { useNavSections } from '../../hooks/use-nav-sections';
import { DocsNav } from '../docs-nav';
import { IconButton } from '../icon-button';
import type { DocsMobileMenuProps } from './docs-mobile-menu.types';

export function DocsMobileMenu({ isOpen, onClose }: DocsMobileMenuProps) {
  const { sections, activeSection, activeHref } = useNavSections();
  const [chosen, setChosen] = useState<string | null>(null);
  const section = sections.find((item) => item.id === chosen) ?? activeSection;

  return (
    <Modal visible={isOpen} transparent animationType="fade" onRequestClose={onClose}>
      <View className="flex-1 flex-row">
        <SafeAreaView edges={['top', 'bottom', 'left']} className="w-80 max-w-[85%] bg-background">
          <View className="h-14 flex-row items-center justify-between border-b border-border px-2">
            <Logo size="sm" className="px-2" />
            <IconButton icon={X} label={DOCS_LABELS.closeMenu} onPress={onClose} />
          </View>
          <View className="px-3 pt-4">
            <Tabs
              scrollable
              options={sections.map((item) => ({ value: item.id, label: item.title }))}
              value={section.id}
              onValueChange={setChosen}
              accessibilityLabel={DOCS_LABELS.sections}
            />
          </View>
          <ScrollView contentContainerClassName="px-3 py-4">
            <DocsNav key={section.id} section={section} activeHref={activeHref} />
          </ScrollView>
        </SafeAreaView>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={DOCS_LABELS.closeMenu}
          onPress={onClose}
          className="flex-1 bg-overlay"
        />
      </View>
    </Modal>
  );
}
