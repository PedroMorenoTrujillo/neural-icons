import { defineIcon } from '../lib/icon-definition.js';

export const iconGapVerticalFilled = defineIcon({
  name: 'gap-vertical-filled',
  category: 'system',
  tags: [
    'gap-vertical',
    'gap',
    'spacing',
    'space',
    'between',
    'padding',
    'system',
    'lucide',
    'filled',
  ],
  variant: 'filled',
  paths: [
    'M2 12h2',
    'M8 12h2',
    'M14 12h2',
    'M20 12h2',
    'M3 21v-3a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3',
    'M3 3v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V3',
  ],
  stroke: 'currentColor',
});
