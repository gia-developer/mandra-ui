export type PermissionExpiryState = 'active' | 'expiring-soon' | 'expired';

export type PermissionExpiryProps = {
  state: PermissionExpiryState;
  title: string;
  description?: string;
  onPress?: () => void;
  className?: string;
};
