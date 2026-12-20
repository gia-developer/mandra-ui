import type { DocEntry } from '../../../types/docs.types';
import { AvatarTypesExample, AvatarSizesExample } from './avatar.examples';

export const AVATAR_ENTRY: DocEntry = {
  slug: 'avatar',
  title: 'Avatar',
  description:
    'Shows a person, a card or the agent. Images fall back to a placeholder icon when they fail to load.',
  layer: 'atom',
  examples: [
    { title: 'Types', Preview: AvatarTypesExample },
    { title: 'Sizes', Preview: AvatarSizesExample },
  ],
};
