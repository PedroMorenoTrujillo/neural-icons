import { defineIcon } from '../lib/icon-definition.js';

export const iconWifiLow = defineIcon({
  name: 'wifi-low',
  category: 'status',
  tags: [
    'wifi-low',
    'connection',
    'signal',
    'wireless',
    'network',
    'status',
    'lucide',
  ],
  transform: 'translate(0 -5.5) scale(1.00000)',
  paths: ['M12 20h.01', 'M8.5 16.429a5 5 0 0 1 7 0'],
});
