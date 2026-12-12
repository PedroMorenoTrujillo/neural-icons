import { defineIcon } from '../lib/icon-definition.js';

export const iconMove = defineIcon({
  name: 'move',
  category: 'navigation',
  tags: ['move', 'arrows', 'navigation', 'lucide'],
  paths: [
    'M12 2v20',
    'm15 19-3 3-3-3',
    'm19 9 3 3-3 3',
    'M2 12h20',
    'm5 9-3 3 3 3',
    'm9 5 3-3 3 3',
  ],
});
