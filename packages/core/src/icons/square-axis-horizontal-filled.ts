import { defineIcon } from '../lib/icon-definition.js';

export const iconSquareAxisHorizontalFilled = defineIcon({
  name: 'square-axis-horizontal-filled',
  category: 'action',
  tags: [
    'square-axis-horizontal',
    'split-square-vertical',
    'square-split-vertical',
    'reflect',
    'flip',
    'mirror',
    'alignment',
    'centerline',
    'action',
    'lucide',
    'filled',
  ],
  variant: 'filled',
  paths: [
    'M21 16v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3',
    'M21 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v3',
    'M22 12H2',
  ],
  stroke: 'currentColor',
});
