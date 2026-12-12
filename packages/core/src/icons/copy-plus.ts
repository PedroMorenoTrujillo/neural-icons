import { defineIcon } from '../lib/icon-definition.js';

export const iconCopyPlus = defineIcon({
  name: 'copy-plus',
  category: 'action',
  tags: [
    'copy-plus',
    'clone',
    'duplicate',
    'multiple',
    'plus',
    'add',
    'action',
    'lucide',
  ],
  paths: [
    'M15 12L15 18',
    'M12 15L18 15',
    'M10 8H20a2 2 0 0 1 2 2V20a2 2 0 0 1 -2 2H10a2 2 0 0 1 -2 -2V10a2 2 0 0 1 2 -2z',
    'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2',
  ],
});
