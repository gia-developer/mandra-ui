import { ArrowRight, Plus } from 'lucide-react-native';
import { View } from 'react-native';

import { Button } from '@/components/ui/button';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function ButtonVariantsExample() {
  return (
    <View className="flex-row flex-wrap justify-center gap-4">
      <DocsSpecimen label="default">
        <Button variant="default">Button</Button>
      </DocsSpecimen>
      <DocsSpecimen label="secondary">
        <Button variant="secondary">Button</Button>
      </DocsSpecimen>
      <DocsSpecimen label="outline">
        <Button variant="outline">Button</Button>
      </DocsSpecimen>
      <DocsSpecimen label="ghost">
        <Button variant="ghost">Button</Button>
      </DocsSpecimen>
      <DocsSpecimen label="link">
        <Button variant="link">Button</Button>
      </DocsSpecimen>
      <DocsSpecimen label="destructive">
        <Button variant="destructive">Button</Button>
      </DocsSpecimen>
      <DocsSpecimen label="inverse">
        <Button variant="inverse">Button</Button>
      </DocsSpecimen>
      <DocsSpecimen label="glass">
        <Button variant="glass">Button</Button>
      </DocsSpecimen>
    </View>
  );
}

export function ButtonSizesExample() {
  return (
    <View className="flex-row flex-wrap items-end justify-center gap-4">
      <DocsSpecimen label="sm 44 px">
        <Button size="sm">Button</Button>
      </DocsSpecimen>
      <DocsSpecimen label="default 48 px">
        <Button>Button</Button>
      </DocsSpecimen>
      <DocsSpecimen label="lg 56 px">
        <Button size="lg">Button</Button>
      </DocsSpecimen>
    </View>
  );
}

export function ButtonIconSizesExample() {
  return (
    <View className="flex-row flex-wrap items-end justify-center gap-4">
      <DocsSpecimen label="icon-sm 44 px">
        <Button size="icon-sm" icon={Plus} accessibilityLabel="Add" />
      </DocsSpecimen>
      <DocsSpecimen label="icon 48 px">
        <Button size="icon" icon={Plus} accessibilityLabel="Add" />
      </DocsSpecimen>
      <DocsSpecimen label="icon-lg 56 px">
        <Button size="icon-lg" icon={Plus} accessibilityLabel="Add" />
      </DocsSpecimen>
      <DocsSpecimen label="icon, outline">
        <Button size="icon" variant="outline" icon={Plus} accessibilityLabel="Add" />
      </DocsSpecimen>
    </View>
  );
}

export function ButtonWithIconsExample() {
  return (
    <View className="flex-row flex-wrap justify-center gap-4">
      <DocsSpecimen label="Leading icon">
        <Button leadingIcon={Plus}>Add money</Button>
      </DocsSpecimen>
      <DocsSpecimen label="Trailing icon">
        <Button variant="outline" trailingIcon={ArrowRight}>
          Continue
        </Button>
      </DocsSpecimen>
    </View>
  );
}

export function ButtonStatesExample() {
  return (
    <View className="flex-row flex-wrap justify-center gap-4">
      <DocsSpecimen label="Loading">
        <Button loading>Sending</Button>
      </DocsSpecimen>
      <DocsSpecimen label="Disabled">
        <Button disabled>Button</Button>
      </DocsSpecimen>
    </View>
  );
}
