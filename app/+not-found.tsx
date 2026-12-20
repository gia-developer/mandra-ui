import { Link } from 'expo-router';
import { Text, View } from 'react-native';

import { TYPOGRAPHY } from '@/theme';

export default function NotFoundScreen() {
  return (
    <View className="flex-1 items-center justify-center gap-4 bg-background px-4">
      <Text className={`${TYPOGRAPHY['xl-semibold']} text-foreground`}>
        This screen doesn&apos;t exist.
      </Text>
      <Link href="/">
        <Text className={`${TYPOGRAPHY['base-medium-underline']} text-primary-text`}>
          Go to home
        </Text>
      </Link>
    </View>
  );
}
