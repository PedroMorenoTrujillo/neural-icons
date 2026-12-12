import { defineIcon } from '../lib/icon-definition.js';

export const iconCurrencyFilled = defineIcon({
  name: 'currency-filled',
  category: 'commerce',
  tags: ['currency', 'finance', 'money', 'commerce', 'lucide', 'filled'],
  variant: 'filled',
  paths: [
    'M20 12a8 8 0 1 0 -16 0a8 8 0 1 0 16 0z',
    'M3 3L6 6',
    'M21 3L18 6',
    'M3 21L6 18',
    'M21 21L18 18',
  ],
  stroke: 'currentColor',
});
