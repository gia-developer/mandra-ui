import { Bell } from 'lucide-react-native';
import { View } from 'react-native';

import { Icon } from '@/components/ui/icon';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function IconSizesExample() {
  return (
    <View className="flex-row flex-wrap items-end justify-center gap-8">
      <DocsSpecimen label="xs 14 px">
        <Icon as={Bell} size="xs" />
      </DocsSpecimen>
      <DocsSpecimen label="sm 16 px">
        <Icon as={Bell} size="sm" />
      </DocsSpecimen>
      <DocsSpecimen label="default 20 px">
        <Icon as={Bell} size="default" />
      </DocsSpecimen>
      <DocsSpecimen label="lg 24 px">
        <Icon as={Bell} size="lg" />
      </DocsSpecimen>
      <DocsSpecimen label="xl 28 px">
        <Icon as={Bell} size="xl" />
      </DocsSpecimen>
      <DocsSpecimen label="2xl 40 px">
        <Icon as={Bell} size="2xl" />
      </DocsSpecimen>
    </View>
  );
}

export function IconTonesExample() {
  return (
    <View className="flex-row flex-wrap justify-center gap-6">
      <DocsSpecimen label="default">
        <View className="p-1">
          <Icon as={Bell} tone="default" />
        </View>
      </DocsSpecimen>
      <DocsSpecimen label="muted">
        <View className="p-1">
          <Icon as={Bell} tone="muted" />
        </View>
      </DocsSpecimen>
      <DocsSpecimen label="primary">
        <View className="p-1">
          <Icon as={Bell} tone="primary" />
        </View>
      </DocsSpecimen>
      <DocsSpecimen label="success">
        <View className="p-1">
          <Icon as={Bell} tone="success" />
        </View>
      </DocsSpecimen>
      <DocsSpecimen label="warning">
        <View className="p-1">
          <Icon as={Bell} tone="warning" />
        </View>
      </DocsSpecimen>
      <DocsSpecimen label="destructive">
        <View className="p-1">
          <Icon as={Bell} tone="destructive" />
        </View>
      </DocsSpecimen>
      <DocsSpecimen label="info">
        <View className="p-1">
          <Icon as={Bell} tone="info" />
        </View>
      </DocsSpecimen>
      <DocsSpecimen label="agent">
        <View className="p-1">
          <Icon as={Bell} tone="agent" />
        </View>
      </DocsSpecimen>
      <DocsSpecimen label="inverse">
        <View className="rounded-full bg-inverse p-1">
          <Icon as={Bell} tone="inverse" />
        </View>
      </DocsSpecimen>
    </View>
  );
}
