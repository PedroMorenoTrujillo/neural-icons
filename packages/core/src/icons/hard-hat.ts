import { defineIcon } from '../lib/icon-definition.js';

export const iconHardHat = defineIcon({
  name: 'hard-hat',
  category: 'system',
  tags: ['hard-hat', 'helmet', 'construction', 'safety', 'system', 'lucide'],
  transform: 'translate(0 0.5) scale(1.00000)',
  paths: [
    'M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5',
    'M14 6a6 6 0 0 1 6 6v3',
    'M4 15v-3a6 6 0 0 1 6-6',
    'M3 15H21a1 1 0 0 1 1 1V18a1 1 0 0 1 -1 1H3a1 1 0 0 1 -1 -1V16a1 1 0 0 1 1 -1z',
  ],
});
