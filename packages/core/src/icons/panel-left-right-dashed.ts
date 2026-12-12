import { defineIcon } from '../lib/icon-definition.js';

export const iconPanelLeftRightDashed = defineIcon({
  name: 'panel-left-right-dashed',
  category: 'navigation',
  tags: [
    'panel-left-right-dashed',
    'position',
    'placement',
    'left',
    'left edge',
    'leftmost',
    'navigation',
    'lucide',
  ],
  paths: [
    'M15 10V9',
    'M15 15v-1',
    'M15 21v-2',
    'M15 5V3',
    'M9 10V9',
    'M9 15v-1',
    'M9 21v-2',
    'M9 5V3',
    'M5 3H19a2 2 0 0 1 2 2V19a2 2 0 0 1 -2 2H5a2 2 0 0 1 -2 -2V5a2 2 0 0 1 2 -2z',
  ],
});
