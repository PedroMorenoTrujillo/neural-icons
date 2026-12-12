import { defineIcon } from '../lib/icon-definition.js';

export const iconFullscreenFilled = defineIcon({
  name: 'fullscreen-filled',
  category: 'system',
  tags: [
    'fullscreen',
    'expand',
    'unfold',
    'zoom',
    'preview',
    'focus',
    'system',
    'lucide',
    'filled',
  ],
  variant: 'filled',
  paths: [
    'M3 7V5a2 2 0 0 1 2-2h2',
    'M17 3h2a2 2 0 0 1 2 2v2',
    'M21 17v2a2 2 0 0 1-2 2h-2',
    'M7 21H5a2 2 0 0 1-2-2v-2',
    'M8 8H16a1 1 0 0 1 1 1V15a1 1 0 0 1 -1 1H8a1 1 0 0 1 -1 -1V9a1 1 0 0 1 1 -1z',
  ],
  stroke: 'currentColor',
});
