import { defineIcon } from '../lib/icon-definition.js';

export const iconBatteryExclamationPointFilled = defineIcon({
  name: 'battery-exclamation-point-filled',
  category: 'status',
  tags: [
    'battery-exclamation-point',
    'battery-warning',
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
    'M10 16h.01',
    'M10 8v4',
    'M14 6h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2',
    'M22 14v-4',
    'M6 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2',
  ],
  stroke: 'currentColor',
});
