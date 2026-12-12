import { defineIcon } from '../lib/icon-definition.js';

export const iconWifiHighFilled = defineIcon({
  name: 'wifi-high-filled',
  category: 'status',
  tags: [
    'wifi-high',
    'connection',
    'signal',
    'wireless',
    'network',
    'status',
    'lucide',
    'filled',
  ],
  transform: 'translate(0 -3) scale(1.00000)',
  variant: 'filled',
  paths: [
    'M12 20h.01',
    'M5 12.859a10 10 0 0 1 14 0',
    'M8.5 16.429a5 5 0 0 1 7 0',
  ],
  stroke: 'currentColor',
});
