import { Backdrop } from '@/components/ui/backdrop';
import { Toast } from '@/components/ui/toast';

import { DocsSpecimen } from '../../../components/docs-specimen';

const noop = () => {};

export function ToastVariantsExample() {
  return (
    <Backdrop glow="bottom" className="w-full max-w-sm" contentClassName="gap-6 p-4">
      <DocsSpecimen label="default" fill>
        <Toast title="Card frozen" description="You can unfreeze it any time." />
      </DocsSpecimen>
      <DocsSpecimen label="success" fill>
        <Toast variant="success" title="Payment sent" description="Marta will get it in seconds." />
      </DocsSpecimen>
      <DocsSpecimen label="destructive, with action" fill>
        <Toast
          variant="destructive"
          title="Payment failed"
          description="Your bank declined it."
          action={{ label: 'Try again', onPress: noop }}
        />
      </DocsSpecimen>
      <DocsSpecimen label="agent" fill>
        <Toast
          variant="agent"
          title="Agent paid Grocer Co."
          description="€84.20, within your weekly limit."
        />
      </DocsSpecimen>
    </Backdrop>
  );
}
