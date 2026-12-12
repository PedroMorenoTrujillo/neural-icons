import { defineIcon } from '../lib/icon-definition.js';

export const iconSignalHighFilled = defineIcon({
  name: 'signal-high-filled',
  category: 'status',
  tags: [
    'signal-high',
    'connection',
    'wireless',
    'gsm',
    'phone',
    '2g',
    'status',
    'lucide',
    'filled',
  ],
  transform: 'translate(2.5 -2) scale(1.00000)',
  variant: 'filled',
  paths: ['M2 20h.01', 'M7 20v-4', 'M12 20v-8', 'M17 20V8'],
  stroke: 'currentColor',
});
