import { defineIcon } from '../lib/icon-definition.js';

export const iconDomeFilled = defineIcon({
  name: 'dome-filled',
  category: 'system',
  tags: [
    'dome',
    'roof',
    'cupola',
    'rotunda',
    'shelter',
    'building',
    'system',
    'lucide',
    'filled',
  ],
  transform: 'translate(0 0.5) scale(1.00000)',
  variant: 'filled',
  paths: [
    'M10 21v-3a2 2 0 0 1 4 0v3',
    'M12 2v2',
    'M18 12v9',
    'M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1z',
    'M4 12a8 8 0 0 1 16 0',
    'M6 12v9',
  ],
  stroke: 'currentColor',
});
