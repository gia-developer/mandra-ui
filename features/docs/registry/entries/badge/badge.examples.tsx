import { Check } from 'lucide-react-native';
import { View } from 'react-native';

import { Badge } from '@/components/ui/badge';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function BadgeVariantsExample() {
  return (
    <View className="flex-row flex-wrap justify-center gap-4">
      <DocsSpecimen label="default">
        <Badge variant="default">Badge</Badge>
      </DocsSpecimen>
      <DocsSpecimen label="secondary">
        <Badge variant="secondary">Badge</Badge>
      </DocsSpecimen>
      <DocsSpecimen label="outline">
        <Badge variant="outline">Badge</Badge>
      </DocsSpecimen>
      <DocsSpecimen label="destructive">
        <Badge variant="destructive">Badge</Badge>
      </DocsSpecimen>
      <DocsSpecimen label="success">
        <Badge variant="success">Badge</Badge>
      </DocsSpecimen>
      <DocsSpecimen label="warning">
        <Badge variant="warning">Badge</Badge>
      </DocsSpecimen>
      <DocsSpecimen label="info">
        <Badge variant="info">Badge</Badge>
      </DocsSpecimen>
    </View>
  );
}

export function BadgeRiskExample() {
  return (
    <View className="flex-row flex-wrap justify-center gap-4">
      <DocsSpecimen label="risk-low">
        <Badge variant="risk-low">Badge</Badge>
      </DocsSpecimen>
      <DocsSpecimen label="risk-medium">
        <Badge variant="risk-medium">Badge</Badge>
      </DocsSpecimen>
      <DocsSpecimen label="risk-high">
        <Badge variant="risk-high">Badge</Badge>
      </DocsSpecimen>
    </View>
  );
}

export function BadgeWithIconExample() {
  return (
    <View className="flex-row flex-wrap justify-center gap-4">
      <DocsSpecimen label="With icon">
        <Badge variant="success" icon={Check}>
          Verified
        </Badge>
      </DocsSpecimen>
      <DocsSpecimen label="agent">
        <Badge variant="agent">Agent</Badge>
      </DocsSpecimen>
    </View>
  );
}
