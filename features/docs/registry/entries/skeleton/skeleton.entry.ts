import type { DocEntry } from '../../../types/docs.types';
import { SkeletonShapesExample } from './skeleton.examples';

export const SKELETON_ENTRY: DocEntry = {
  slug: 'skeleton',
  title: 'Skeleton',
  description:
    'Placeholder while content loads. It pulses gently and is hidden from screen readers.',
  layer: 'atom',
  examples: [{ title: 'Shapes', Preview: SkeletonShapesExample }],
};
