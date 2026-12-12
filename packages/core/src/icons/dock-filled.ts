import { defineIcon } from '../lib/icon-definition.js';

export const iconDockFilled = defineIcon({
  name: 'dock-filled',
  category: 'system',
  tags: [
    'dock',
    'position',
    'placement',
    'bottom',
    'bottommost',
    'bottom edge',
    'system',
    'lucide',
    'filled',
  ],
  variant: 'filled',
  paths: [
    'M2 8h20',
    'M4 4H20a2 2 0 0 1 2 2V18a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2V6a2 2 0 0 1 2 -2z',
    'M6 16h12',
  ],
  stroke: 'currentColor',
});
