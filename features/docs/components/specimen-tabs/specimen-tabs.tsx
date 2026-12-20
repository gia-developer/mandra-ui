import { Tabs } from '@/components/ui/tabs';

import { DOCS_LABELS } from '../../constants/docs-content';
import type { SpecimenTabsProps } from './specimen-tabs.types';

export function SpecimenTabs({ specimens, value, onValueChange }: SpecimenTabsProps) {
  return (
    <Tabs
      scrollable
      options={specimens.map((specimen) => ({ value: specimen.label, label: specimen.label }))}
      value={value}
      onValueChange={onValueChange}
      accessibilityLabel={DOCS_LABELS.specimens}
    />
  );
}
