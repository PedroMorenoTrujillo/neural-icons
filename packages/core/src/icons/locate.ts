import { defineIcon } from '../lib/icon-definition.js';

export const iconLocate = defineIcon({
  name: 'locate',
  category: 'navigation',
  tags: ['locate', 'map', 'gps', 'location', 'cross', 'navigation', 'lucide'],
  paths: [
    'M2 12L5 12',
    'M19 12L22 12',
    'M12 2L12 5',
    'M12 19L12 22',
    'M19 12a7 7 0 1 0 -14 0a7 7 0 1 0 14 0z',
  ],
});
