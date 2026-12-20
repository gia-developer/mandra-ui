import type { DocEntry } from '../../../types/docs.types';
import { PermissionExpiryStatesExample } from './permission-expiry.examples';

export const PERMISSION_EXPIRY_ENTRY: DocEntry = {
  slug: 'permission-expiry',
  title: 'Permission expiry',
  description:
    'Shows when an agent permission ends. With an action it shows a chevron and can be tapped.',
  layer: 'molecule',
  examples: [{ title: 'States', Preview: PermissionExpiryStatesExample }],
};
