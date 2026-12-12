import { defineIcon } from '../lib/icon-definition.js';

export const iconSquareAxisVerticalFilled = defineIcon({
  name: 'square-axis-vertical-filled',
  category: 'action',
  tags: [
    'square-axis-vertical',
    'split-square-horizontal',
    'square-split-horizontal',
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
    'M12 2v20',
    'M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3',
    'M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3',
  ],
  stroke: 'currentColor',
});
