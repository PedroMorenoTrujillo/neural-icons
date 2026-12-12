import { defineIcon } from '../lib/icon-definition.js';

export const iconBatteryLow = defineIcon({
  name: 'battery-low',
  category: 'status',
  tags: [
    'battery-low',
    'power',
    'electricity',
    'energy',
    'accumulator',
    'charge',
    'status',
    'lucide',
  ],
  paths: [
    'M22 14v-4',
    'M6 14v-4',
    'M4 6H16a2 2 0 0 1 2 2V16a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2V8a2 2 0 0 1 2 -2z',
  ],
});
