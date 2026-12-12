import { defineIcon } from '../lib/icon-definition.js';

export const iconShipWheelFilled = defineIcon({
  name: 'ship-wheel-filled',
  category: 'navigation',
  tags: [
    'ship-wheel',
    'boat',
    'knots',
    'nautical mile',
    'maritime',
    'sailing',
    'navigation',
    'lucide',
    'filled',
  ],
  variant: 'filled',
  paths: [
    'M20 12a8 8 0 1 0 -16 0a8 8 0 1 0 16 0z',
    'M12 2v7.5',
    'm19 5-5.23 5.23',
    'M22 12h-7.5',
    'm19 19-5.23-5.23',
    'M12 14.5V22',
    'M10.23 13.77 5 19',
    'M9.5 12H2',
    'M10.23 10.23 5 5',
    'M14.5 12a2.5 2.5 0 1 0 -5 0a2.5 2.5 0 1 0 5 0z',
  ],
  stroke: 'currentColor',
});
