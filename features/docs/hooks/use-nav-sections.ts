import { usePathname } from 'expo-router';
import { useMemo } from 'react';

import { DOCS_ENTRIES } from '../registry/docs-registry';
import { buildNavSections, findActiveSection } from '../utils/navigation';

const SECTIONS = buildNavSections(DOCS_ENTRIES);

export function useNavSections() {
  const pathname = usePathname();
  const activeSection = useMemo(() => findActiveSection(SECTIONS, pathname), [pathname]);

  return { sections: SECTIONS, activeSection, activeHref: pathname };
}
