import { defineIcon } from '../lib/icon-definition.js';

export const iconMaximize2Filled = defineIcon({
  name: 'maximize-2-filled',
  category: 'system',
  tags: [
    'maximize-2',
    'fullscreen',
    'expand',
    'unfold',
    'dashed',
    'arrows',
    'system',
    'lucide',
    'filled',
  ],
  variant: 'filled',
  paths: ['M15 3h6v6', 'm21 3-7 7', 'm3 21 7-7', 'M9 21H3v-6'],
  stroke: 'currentColor',
});
