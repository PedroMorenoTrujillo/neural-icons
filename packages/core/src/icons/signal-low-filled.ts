import { defineIcon } from '../lib/icon-definition.js';

export const iconSignalLowFilled = defineIcon({
  name: 'signal-low-filled',
  category: 'status',
  tags: [
    'signal-low',
    'connection',
    'wireless',
    'gsm',
    'phone',
    '2g',
    'status',
    'lucide',
    'filled',
  ],
  transform: 'translate(7.5 -6) scale(1.00000)',
  variant: 'filled',
  paths: ['M2 20h.01', 'M7 20v-4'],
  stroke: 'currentColor',
});
