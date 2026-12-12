import { defineIcon } from '../lib/icon-definition.js';

export const iconGapHorizontalFilled = defineIcon({
  name: 'gap-horizontal-filled',
  category: 'system',
  tags: [
    'gap-horizontal',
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
    'M12 2v2',
    'M12 8v2',
    'M12 14v2',
    'M12 20v2',
    'M21 3h-3a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3',
    'M3 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H3',
  ],
  stroke: 'currentColor',
});
