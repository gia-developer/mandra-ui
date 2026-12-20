import type { DocSpecimenSource } from '../../types/docs.types';

export type SpecimenTabsProps = {
  specimens: DocSpecimenSource[];
  value: string;
  onValueChange: (label: string) => void;
};
