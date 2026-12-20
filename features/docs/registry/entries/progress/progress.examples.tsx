import { View } from 'react-native';

import { Progress } from '@/components/ui/progress';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function ProgressValuesExample() {
  return (
    <View className="w-full max-w-xs gap-4">
      <DocsSpecimen label="0%" fill>
        <Progress value={0} accessibilityLabel="0 percent" />
      </DocsSpecimen>
      <DocsSpecimen label="25%" fill>
        <Progress value={25} accessibilityLabel="25 percent" />
      </DocsSpecimen>
      <DocsSpecimen label="50%" fill>
        <Progress value={50} accessibilityLabel="50 percent" />
      </DocsSpecimen>
      <DocsSpecimen label="75%" fill>
        <Progress value={75} accessibilityLabel="75 percent" />
      </DocsSpecimen>
      <DocsSpecimen label="100%" fill>
        <Progress value={100} accessibilityLabel="100 percent" />
      </DocsSpecimen>
    </View>
  );
}

export function ProgressVariantsExample() {
  return (
    <View className="w-full max-w-xs gap-4">
      <DocsSpecimen label="default" fill>
        <Progress value={60} variant="default" />
      </DocsSpecimen>
      <DocsSpecimen label="success" fill>
        <Progress value={60} variant="success" />
      </DocsSpecimen>
      <DocsSpecimen label="warning" fill>
        <Progress value={60} variant="warning" />
      </DocsSpecimen>
      <DocsSpecimen label="destructive" fill>
        <Progress value={60} variant="destructive" />
      </DocsSpecimen>
      <DocsSpecimen label="agent" fill>
        <Progress value={60} variant="agent" />
      </DocsSpecimen>
    </View>
  );
}
