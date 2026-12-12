import { defineIcon } from '../lib/icon-definition.js';

export const iconRoadFilled = defineIcon({
  name: 'road-filled',
  category: 'navigation',
  tags: [
    'road',
    'street',
    'highway',
    'route',
    'path',
    'navigation',
    'lucide',
    'filled',
  ],
  variant: 'filled',
  paths: [
    'M12 17v4',
    'M12 5V3',
    'M12 9v3',
    'M2.077 18.449A2 2 0 0 0 4 21h16a2 2 0 0 0 1.924-2.55l-4-14A2 2 0 0 0 16 3H8a2 2 0 0 0-1.924 1.45z',
  ],
  stroke: 'currentColor',
});
