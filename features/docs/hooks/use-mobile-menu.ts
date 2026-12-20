import { usePathname } from 'expo-router';
import { useCallback, useState } from 'react';

export function useMobileMenu() {
  const pathname = usePathname();
  const [openedAt, setOpenedAt] = useState<string | null>(null);

  const open = useCallback(() => setOpenedAt(pathname), [pathname]);
  const close = useCallback(() => setOpenedAt(null), []);

  return { isOpen: openedAt === pathname, open, close };
}
