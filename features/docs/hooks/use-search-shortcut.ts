import { useEffect } from 'react';
import { Platform } from 'react-native';

export function useSearchShortcut(onOpen: () => void) {
  useEffect(() => {
    if (Platform.OS !== 'web') return undefined;
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpen();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onOpen]);
}
