import { defineIcon } from '../lib/icon-definition.js';

export const iconBatteryPlusFilled = defineIcon({
  name: 'battery-plus-filled',
  category: 'status',
  tags: [
    'battery-plus',
    'power',
    'electricity',
    'energy',
    'accumulator',
    'charge',
    'status',
    'lucide',
    'filled',
  ],
  variant: 'filled',
  paths: [
    'M10 9v6',
    'M12.543 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-3.605',
    'M22 14v-4',
    'M7 12h6',
    'M7.606 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3.606',
  ],
  stroke: 'currentColor',
});
