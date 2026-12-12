import { defineIcon } from '../lib/icon-definition.js';

export const iconSkull = defineIcon({
  name: 'skull',
  category: 'system',
  tags: ['skull', 'death', 'danger', 'bone', 'system', 'lucide'],
  transform: 'translate(0 -0.499) scale(1.00000)',
  paths: [
    'm12.5 17-.5-1-.5 1z',
    'M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z',
    'M16 12a1 1 0 1 0 -2 0a1 1 0 1 0 2 0z',
    'M10 12a1 1 0 1 0 -2 0a1 1 0 1 0 2 0z',
  ],
});
