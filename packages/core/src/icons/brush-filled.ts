import { defineIcon } from '../lib/icon-definition.js';

export const iconBrushFilled = defineIcon({
  name: 'brush-filled',
  category: 'action',
  tags: [
    'brush',
    'clean',
    'sweep',
    'refactor',
    'remove',
    'draw',
    'action',
    'lucide',
    'filled',
  ],
  transform: 'translate(0.002 0.499) scale(1.00000)',
  variant: 'filled',
  paths: [
    'm11 10 3 3',
    'M6.5 21A3.5 3.5 0 1 0 3 17.5a2.62 2.62 0 0 1-.708 1.792A1 1 0 0 0 3 21z',
    'M9.969 17.031 21.378 5.624a1 1 0 0 0-3.002-3.002L6.967 14.031',
  ],
  stroke: 'currentColor',
});
