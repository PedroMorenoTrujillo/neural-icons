import { defineIcon } from '../lib/icon-definition.js';

export const iconSummaryFilled = defineIcon({
  name: 'summary-filled',
  category: 'system',
  tags: [
    'summary',
    'brief',
    'abstract',
    'synopsis',
    'report',
    'digest',
    'system',
    'lucide',
    'filled',
  ],
  transform: 'translate(0 -1) scale(1.00000)',
  variant: 'filled',
  paths: [
    'M15 4H7',
    'm18 16 3 3-3 3',
    'M3 4v13a2 2 0 0 0 2 2h16',
    'M7 14h7',
    'M7 9h12',
  ],
  stroke: 'currentColor',
});
