import { defineIcon } from '../lib/icon-definition.js';

export const iconWifiLowFilled = defineIcon({
  name: 'wifi-low-filled',
  category: 'status',
  tags: [
    'wifi-low',
    'connection',
    'signal',
    'wireless',
    'network',
    'status',
    'lucide',
    'filled',
  ],
  transform: 'translate(0 -5.5) scale(1.00000)',
  variant: 'filled',
  paths: ['M12 20h.01', 'M8.5 16.429a5 5 0 0 1 7 0'],
  stroke: 'currentColor',
});
