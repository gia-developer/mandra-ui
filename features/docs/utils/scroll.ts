import { Platform } from 'react-native';

export const exampleAnchorId = (title: string) =>
  `example-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

export const scrollToAnchor = (id: string) => {
  if (Platform.OS !== 'web') return;
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
