import { Button } from '@/components/ui/button';

import type { TemplateActionsProps } from '../../types/templates.types';

const noop = () => {};

export function TemplateActions({ actions }: TemplateActionsProps) {
  return (
    <>
      {actions.map((action, index) => (
        <Button
          key={action.label}
          size="lg"
          variant={action.variant ?? (index === 0 ? 'default' : 'outline')}
          className="w-full"
          disabled={action.disabled}
          onPress={action.onPress ?? noop}>
          {action.label}
        </Button>
      ))}
    </>
  );
}
