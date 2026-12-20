import type { LucideIcon } from 'lucide-react-native';
import type { ImageSourcePropType } from 'react-native';

export type AvatarSize = 'sm' | 'default' | 'lg';

type AvatarBaseProps = {
  size?: AvatarSize;
  accessibilityLabel?: string;
  className?: string;
};

export type AvatarProps = AvatarBaseProps &
  (
    | { type: 'initials'; initials: string }
    | { type: 'icon'; icon: LucideIcon }
    | { type: 'image'; source?: ImageSourcePropType }
    | { type: 'orb' }
  );
