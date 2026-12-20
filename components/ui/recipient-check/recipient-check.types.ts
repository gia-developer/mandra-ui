export type RecipientCheckResult =
  'checking' | 'match' | 'close-match' | 'no-match' | 'unavailable';

export type RecipientCheckProps = {
  name: string;
  account: string;
  initials: string;
  result: RecipientCheckResult;
  message: string;
  className?: string;
};
