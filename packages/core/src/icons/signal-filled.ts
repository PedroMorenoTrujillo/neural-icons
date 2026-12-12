import { defineIcon } from '../lib/icon-definition.js';

export const iconSignalFilled = defineIcon({
  name: 'signal-filled',
  category: 'status',
  tags: [
    'signal',
    'connection',
    'wireless',
    'gsm',
    'phone',
    '2g',
    'status',
    'lucide',
    'filled',
  ],
  variant: 'filled',
  paths: ['M2 20h.01', 'M7 20v-4', 'M12 20v-8', 'M17 20V8', 'M22 4v16'],
  stroke: 'currentColor',
});
