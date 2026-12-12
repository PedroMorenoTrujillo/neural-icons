import { defineIcon } from '../lib/icon-definition.js';

export const iconLayoutArrowRightFilled = defineIcon({
  name: 'layout-arrow-right-filled',
  category: 'navigation',
  tags: [
    'layout-arrow-right',
    'direction',
    'movement',
    'horizontal',
    'rightward',
    'rightwards',
    'navigation',
    'lucide',
    'filled',
  ],
  variant: 'filled',
  paths: [
    'M4 3H9a1 1 0 0 1 1 1V9a1 1 0 0 1 -1 1H4a1 1 0 0 1 -1 -1V4a1 1 0 0 1 1 -1z',
    'M15 3H20a1 1 0 0 1 1 1V9a1 1 0 0 1 -1 1H15a1 1 0 0 1 -1 -1V4a1 1 0 0 1 1 -1z',
    'M3 18h18',
    'm18 21 3-3-3-3',
  ],
  stroke: 'currentColor',
});
