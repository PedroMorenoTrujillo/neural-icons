import { defineIcon } from '../lib/icon-definition.js';

export const iconSquareDashedXCornerFilled = defineIcon({
  name: 'square-dashed-x-corner-filled',
  category: 'action',
  tags: [
    'square-dashed-x-corner',
    'dashed',
    'dotted',
    'broken line',
    'selection',
    'square',
    'action',
    'lucide',
    'filled',
  ],
  variant: 'filled',
  paths: [
    'M14 3h1',
    'm16 16 5 5',
    'M19 3a2 2 0 0 1 2 2',
    'm21 16-5 5',
    'M21 9v1',
    'M3 14v1',
    'M3 9v1',
    'M5 21a2 2 0 0 1-2-2',
    'M5 3a2 2 0 0 0-2 2',
    'M9 21h1',
    'M9 3h1',
  ],
  stroke: 'currentColor',
});
