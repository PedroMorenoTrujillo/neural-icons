import { defineIcon } from '../lib/icon-definition.js';

export const iconCigaretteFilled = defineIcon({
  name: 'cigarette-filled',
  category: 'system',
  tags: ['cigarette', 'smoking', 'system', 'lucide', 'filled'],
  transform: 'translate(0 2.5) scale(1.00000)',
  variant: 'filled',
  paths: [
    'M17 12H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h14',
    'M18 8c0-2.5-2-2.5-2-5',
    'M21 16a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1',
    'M22 8c0-2.5-2-2.5-2-5',
    'M7 12v4',
  ],
  stroke: 'currentColor',
});
