import { defineIcon } from '../lib/icon-definition.js';

export const iconFocusFilled = defineIcon({
  name: 'focus-filled',
  category: 'system',
  tags: [
    'focus',
    'camera',
    'lens',
    'photo',
    'dashed',
    'system',
    'lucide',
    'filled',
  ],
  variant: 'filled',
  paths: [
    'M15 12a3 3 0 1 0 -6 0a3 3 0 1 0 6 0z',
    'M3 7V5a2 2 0 0 1 2-2h2',
    'M17 3h2a2 2 0 0 1 2 2v2',
    'M21 17v2a2 2 0 0 1-2 2h-2',
    'M7 21H5a2 2 0 0 1-2-2v-2',
  ],
  stroke: 'currentColor',
});
