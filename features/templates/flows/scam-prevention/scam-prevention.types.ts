import type { RecipientCheckResult } from '@/components/ui/recipient-check';

export type RecipientCheckScreenProps = {
  typedName: string;
  result: RecipientCheckResult;
  message: string;
  primary: string;
  secondary?: string;
  warning?: boolean;
};
