import { defineIcon } from '../lib/icon-definition.js';

export const iconShrinkFilled = defineIcon({
  name: 'shrink-filled',
  category: 'navigation',
  tags: [
    'shrink',
    'collapse',
    'fold',
    'scale',
    'fullscreen',
    'navigation',
    'lucide',
    'filled',
  ],
  variant: 'filled',
  paths: [
    'm15 15 6 6m-6-6v4.8m0-4.8h4.8',
    'M9 19.8V15m0 0H4.2M9 15l-6 6',
    'M15 4.2V9m0 0h4.8M15 9l6-6',
    'M9 4.2V9m0 0H4.2M9 9 3 3',
  ],
  stroke: 'currentColor',
});
