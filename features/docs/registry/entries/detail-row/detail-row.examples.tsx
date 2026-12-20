import { View } from 'react-native';

import { DetailRow } from '@/components/ui/detail-row';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function DetailRowDefaultExample() {
  return (
    <View className="w-full max-w-sm gap-4">
      <DocsSpecimen label="Text, with separator" fill>
        <DetailRow label="Recipient" value="Marta Blanco" />
      </DocsSpecimen>
      <DocsSpecimen label="Badge, no separator" fill>
        <DetailRow label="Status" value="Completed" badge="success" separator={false} />
      </DocsSpecimen>
    </View>
  );
}
