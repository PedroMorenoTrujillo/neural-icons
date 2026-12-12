import { defineIcon } from '../lib/icon-definition.js';

export const iconAlignCenterHorizontalFilled = defineIcon({
  name: 'align-center-horizontal-filled',
  category: 'navigation',
  tags: [
    'align-center-horizontal',
    'center',
    'centre',
    'middle',
    'items',
    'flex',
    'navigation',
    'lucide',
    'filled',
  ],
  variant: 'filled',
  paths: [
    'M2 12h20',
    'M10 16v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4',
    'M10 8V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v4',
    'M20 16v1a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-1',
    'M14 8V7c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2v1',
  ],
  stroke: 'currentColor',
});
