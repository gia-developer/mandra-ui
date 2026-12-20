import type { DocEntry } from '../../../types/docs.types';
import { CardDefaultExample, CardBackdropExample } from './card.examples';

export const CARD_ENTRY: DocEntry = {
  slug: 'card',
  title: 'Card',
  description:
    'Groups related content. Compose it with CardHeader, CardTitle, CardDescription and CardFooter.',
  layer: 'molecule',
  examples: [
    { title: 'Default', Preview: CardDefaultExample },
    { title: 'Backdrop', Preview: CardBackdropExample },
  ],
};
