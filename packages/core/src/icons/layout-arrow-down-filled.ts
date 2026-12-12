import { defineIcon } from '../lib/icon-definition.js';

export const iconLayoutArrowDownFilled = defineIcon({
  name: 'layout-arrow-down-filled',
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
    'filled',
  ],
  variant: 'filled',
  paths: [
    'M4 3H9a1 1 0 0 1 1 1V9a1 1 0 0 1 -1 1H4a1 1 0 0 1 -1 -1V4a1 1 0 0 1 1 -1z',
    'M4 14H9a1 1 0 0 1 1 1V20a1 1 0 0 1 -1 1H4a1 1 0 0 1 -1 -1V15a1 1 0 0 1 1 -1z',
    'M18 3v18',
    'm21 18-3 3-3-3',
  ],
  stroke: 'currentColor',
});
