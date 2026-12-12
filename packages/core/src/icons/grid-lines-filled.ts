import { defineIcon } from '../lib/icon-definition.js';

export const iconGridLinesFilled = defineIcon({
  name: 'grid-lines-filled',
  category: 'system',
  tags: [
    'grid-lines',
    'table',
    'rows',
    'columns',
    'cells',
    'borders',
    'system',
    'lucide',
    'filled',
  ],
  variant: 'filled',
  paths: ['M3 9h18', 'M3 15h18', 'M9 3v18', 'M15 3v18'],
  stroke: 'currentColor',
});
