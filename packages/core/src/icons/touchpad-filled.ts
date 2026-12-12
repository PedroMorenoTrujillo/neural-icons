import { defineIcon } from '../lib/icon-definition.js';

export const iconTouchpadFilled = defineIcon({
  name: 'touchpad-filled',
  category: 'system',
  tags: ['touchpad', 'trackpad', 'cursor', 'system', 'lucide', 'filled'],
  variant: 'filled',
  paths: [
    'M4 4H20a2 2 0 0 1 2 2V18a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2V6a2 2 0 0 1 2 -2z',
    'M2 14h20',
    'M12 20v-6',
  ],
  stroke: 'currentColor',
});
