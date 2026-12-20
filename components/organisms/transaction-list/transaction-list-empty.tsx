import { ArrowLeftRight } from 'lucide-react-native';

import { Avatar } from '@/components/ui/avatar';
import { Text } from '@/components/ui/text';

type TransactionListEmptyProps = {
  title: string;
  description: string;
};

export function TransactionListEmpty({ title, description }: TransactionListEmptyProps) {
  return (
    <>
      <Avatar type="icon" icon={ArrowLeftRight} size="lg" />
      <Text variant="base-medium" className="text-center text-card-foreground">
        {title}
      </Text>
      <Text variant="sm-normal" tone="muted" className="text-center">
        {description}
      </Text>
    </>
  );
}
