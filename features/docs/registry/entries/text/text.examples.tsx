import { View } from 'react-native';

import { Text } from '@/components/ui/text';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function TextVariantsExample() {
  return (
    <View className="w-full gap-4">
      <DocsSpecimen label="xs-normal" fill>
        <Text variant="xs-normal" numberOfLines={1}>
          Send money in seconds
        </Text>
      </DocsSpecimen>
      <DocsSpecimen label="xs-medium" fill>
        <Text variant="xs-medium" numberOfLines={1}>
          Send money in seconds
        </Text>
      </DocsSpecimen>
      <DocsSpecimen label="xs-semibold" fill>
        <Text variant="xs-semibold" numberOfLines={1}>
          Send money in seconds
        </Text>
      </DocsSpecimen>
      <DocsSpecimen label="sm-normal" fill>
        <Text variant="sm-normal" numberOfLines={1}>
          Send money in seconds
        </Text>
      </DocsSpecimen>
      <DocsSpecimen label="sm-medium" fill>
        <Text variant="sm-medium" numberOfLines={1}>
          Send money in seconds
        </Text>
      </DocsSpecimen>
      <DocsSpecimen label="base-normal" fill>
        <Text variant="base-normal" numberOfLines={1}>
          Send money in seconds
        </Text>
      </DocsSpecimen>
      <DocsSpecimen label="base-medium" fill>
        <Text variant="base-medium" numberOfLines={1}>
          Send money in seconds
        </Text>
      </DocsSpecimen>
      <DocsSpecimen label="lg-medium" fill>
        <Text variant="lg-medium" numberOfLines={1}>
          Send money in seconds
        </Text>
      </DocsSpecimen>
      <DocsSpecimen label="xl-medium" fill>
        <Text variant="xl-medium" numberOfLines={1}>
          Send money in seconds
        </Text>
      </DocsSpecimen>
      <DocsSpecimen label="xl-semibold" fill>
        <Text variant="xl-semibold" numberOfLines={1}>
          Send money in seconds
        </Text>
      </DocsSpecimen>
      <DocsSpecimen label="2xl-semibold" fill>
        <Text variant="2xl-semibold" numberOfLines={1}>
          Send money in seconds
        </Text>
      </DocsSpecimen>
      <DocsSpecimen label="3xl-semibold" fill>
        <Text variant="3xl-semibold" numberOfLines={1}>
          Send money in seconds
        </Text>
      </DocsSpecimen>
      <DocsSpecimen label="4xl-semibold" fill>
        <Text variant="4xl-semibold" numberOfLines={1}>
          Send money in seconds
        </Text>
      </DocsSpecimen>
      <DocsSpecimen label="5xl-semibold" fill>
        <Text variant="5xl-semibold" numberOfLines={1}>
          Send money in seconds
        </Text>
      </DocsSpecimen>
      <DocsSpecimen label="sm-medium-underline" fill>
        <Text variant="sm-medium-underline" numberOfLines={1}>
          Send money in seconds
        </Text>
      </DocsSpecimen>
      <DocsSpecimen label="base-medium-underline" fill>
        <Text variant="base-medium-underline" numberOfLines={1}>
          Send money in seconds
        </Text>
      </DocsSpecimen>
      <DocsSpecimen label="lg-medium-underline" fill>
        <Text variant="lg-medium-underline" numberOfLines={1}>
          Send money in seconds
        </Text>
      </DocsSpecimen>
    </View>
  );
}

export function TextTonesExample() {
  return (
    <View className="w-full gap-4">
      <DocsSpecimen label="default" fill>
        <Text variant="base-medium" tone="default">
          Send money in seconds
        </Text>
      </DocsSpecimen>
      <DocsSpecimen label="muted" fill>
        <Text variant="base-medium" tone="muted">
          Send money in seconds
        </Text>
      </DocsSpecimen>
      <DocsSpecimen label="primary" fill>
        <Text variant="base-medium" tone="primary">
          Send money in seconds
        </Text>
      </DocsSpecimen>
      <DocsSpecimen label="success" fill>
        <Text variant="base-medium" tone="success">
          Send money in seconds
        </Text>
      </DocsSpecimen>
      <DocsSpecimen label="warning" fill>
        <Text variant="base-medium" tone="warning">
          Send money in seconds
        </Text>
      </DocsSpecimen>
      <DocsSpecimen label="destructive" fill>
        <Text variant="base-medium" tone="destructive">
          Send money in seconds
        </Text>
      </DocsSpecimen>
      <DocsSpecimen label="info" fill>
        <Text variant="base-medium" tone="info">
          Send money in seconds
        </Text>
      </DocsSpecimen>
      <DocsSpecimen label="agent" fill>
        <Text variant="base-medium" tone="agent">
          Send money in seconds
        </Text>
      </DocsSpecimen>
      <DocsSpecimen label="inverse" fill>
        <View className="self-start rounded-md bg-inverse px-2">
          <Text variant="base-medium" tone="inverse">
            Send money in seconds
          </Text>
        </View>
      </DocsSpecimen>
    </View>
  );
}
