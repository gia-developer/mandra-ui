import { Slot } from 'expo-router';

import { DocsShell } from '@/features/docs';

export default function DocsLayout() {
  return (
    <DocsShell>
      <Slot />
    </DocsShell>
  );
}
