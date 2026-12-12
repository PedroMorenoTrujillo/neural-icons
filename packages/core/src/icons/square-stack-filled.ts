import { defineIcon } from '../lib/icon-definition.js';

export const iconSquareStackFilled = defineIcon({
  name: 'square-stack-filled',
  category: 'action',
  tags: [
    'square-stack',
    'versions',
    'clone',
    'copy',
    'duplicate',
    'multiple',
    'action',
    'lucide',
    'filled',
  ],
  variant: 'filled',
  paths: [
    'M4 10c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2',
    'M10 16c-1.1 0-2-.9-2-2v-4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2',
    'M16 14H20a2 2 0 0 1 2 2V20a2 2 0 0 1 -2 2H16a2 2 0 0 1 -2 -2V16a2 2 0 0 1 2 -2z',
  ],
  stroke: 'currentColor',
});
