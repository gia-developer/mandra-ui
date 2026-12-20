import type { ImageSourcePropType } from 'react-native';

export type OrbSize = 'sm' | 'md' | 'lg' | 'xl';

export type OrbProps = {
  size?: OrbSize | number;
  glow?: boolean;
  source?: ImageSourcePropType;
  className?: string;
};
