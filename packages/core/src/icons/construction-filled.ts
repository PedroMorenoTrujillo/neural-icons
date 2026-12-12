import { defineIcon } from '../lib/icon-definition.js';

export const iconConstructionFilled = defineIcon({
  name: 'construction-filled',
  category: 'system',
  tags: [
    'construction',
    'roadwork',
    'maintenance',
    'blockade',
    'barricade',
    'system',
    'lucide',
    'filled',
  ],
  variant: 'filled',
  paths: [
    'M3 6H21a1 1 0 0 1 1 1V13a1 1 0 0 1 -1 1H3a1 1 0 0 1 -1 -1V7a1 1 0 0 1 1 -1z',
    'M17 14v7',
    'M7 14v7',
    'M17 3v3',
    'M7 3v3',
    'M10 14 2.3 6.3',
    'm14 6 7.7 7.7',
    'm8 6 8 8',
  ],
  stroke: 'currentColor',
});
