import { defineIcon } from '../lib/icon-definition.js';

export const iconCrosshairFilled = defineIcon({
  name: 'crosshair-filled',
  category: 'system',
  tags: ['crosshair', 'aim', 'target', 'system', 'lucide', 'filled'],
  variant: 'filled',
  paths: [
    'M22 12a10 10 0 1 0 -20 0a10 10 0 1 0 20 0z',
    'M22 12L18 12',
    'M6 12L2 12',
    'M12 6L12 2',
    'M12 22L12 18',
  ],
  stroke: 'currentColor',
});
