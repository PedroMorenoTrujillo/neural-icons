import { defineIcon } from '../lib/icon-definition.js';

export const iconRotateCcwSquareFilled = defineIcon({
  name: 'rotate-ccw-square-filled',
  category: 'action',
  tags: [
    'rotate-ccw-square',
    'arrow',
    'left',
    'counter-clockwise',
    'restart',
    'reload',
    'action',
    'lucide',
    'filled',
  ],
  transform: 'translate(0 1) scale(1.00000)',
  variant: 'filled',
  paths: [
    'M20 9V7a2 2 0 0 0-2-2h-6',
    'm15 2-3 3 3 3',
    'M20 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2',
  ],
  stroke: 'currentColor',
});
