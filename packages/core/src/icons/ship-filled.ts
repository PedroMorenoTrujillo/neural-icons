import { defineIcon } from '../lib/icon-definition.js';

export const iconShipFilled = defineIcon({
  name: 'ship-filled',
  category: 'navigation',
  tags: [
    'ship',
    'boat',
    'knots',
    'nautical mile',
    'maritime',
    'sailing',
    'navigation',
    'lucide',
    'filled',
  ],
  transform: 'translate(0 0.5) scale(1.00000)',
  variant: 'filled',
  paths: [
    'M12 2v2',
    'M12 9.189V13',
    'M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6',
    'M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76',
    'M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1',
  ],
  stroke: 'currentColor',
});
