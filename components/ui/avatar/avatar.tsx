import { User } from 'lucide-react-native';
import { useState } from 'react';
import { Image, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Orb } from '@/components/ui/orb';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import {
  AVATAR_DIAMETER,
  AVATAR_ICON_SIZE,
  AVATAR_TEXT_VARIANT,
  DEFAULT_AVATAR_SIZE,
} from './avatar.constants';
import type { AvatarProps } from './avatar.types';
import { avatarVariants } from './avatar.variants';

export function Avatar(props: AvatarProps) {
  const { size = DEFAULT_AVATAR_SIZE, accessibilityLabel, className } = props;
  const [imageFailed, setImageFailed] = useState(false);

  if (props.type === 'orb') {
    return <Orb size={AVATAR_DIAMETER[size]} className={className} />;
  }

  const showImage = props.type === 'image' && props.source && !imageFailed;

  return (
    <View
      role="img"
      aria-label={accessibilityLabel}
      className={cn(avatarVariants({ size, surface: !showImage }), className)}>
      {props.type === 'initials' ? (
        <Text variant={AVATAR_TEXT_VARIANT[size]}>{props.initials}</Text>
      ) : null}
      {props.type === 'icon' ? <Icon as={props.icon} size={AVATAR_ICON_SIZE[size]} /> : null}
      {props.type === 'image' && !showImage ? (
        <Icon as={User} size={AVATAR_ICON_SIZE[size]} />
      ) : null}
      {showImage ? (
        <Image
          source={props.source}
          resizeMode="cover"
          onError={() => setImageFailed(true)}
          className="h-full w-full"
        />
      ) : null}
    </View>
  );
}
