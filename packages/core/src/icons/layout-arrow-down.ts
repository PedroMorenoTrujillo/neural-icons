import { defineIcon } from '../lib/icon-definition.js';

export const iconLayoutArrowDown = defineIcon({
  name: 'layout-arrow-down',
  category: 'navigation',
  tags: [
    'layout-arrow-down',
    'direction',
    'movement',
    'vertical',
    'downward',
    'downwards',
    'navigation',
    'lucide',
  ],
  paths: [
    'M4 3H9a1 1 0 0 1 1 1V9a1 1 0 0 1 -1 1H4a1 1 0 0 1 -1 -1V4a1 1 0 0 1 1 -1z',
    'M4 14H9a1 1 0 0 1 1 1V20a1 1 0 0 1 -1 1H4a1 1 0 0 1 -1 -1V15a1 1 0 0 1 1 -1z',
    'M18 3v18',
    'm21 18-3 3-3-3',
  ],
});
