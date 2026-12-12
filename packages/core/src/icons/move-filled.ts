import { defineIcon } from '../lib/icon-definition.js';

export const iconMoveFilled = defineIcon({
  name: 'move-filled',
  category: 'navigation',
  tags: ['move', 'arrows', 'navigation', 'lucide', 'filled'],
  variant: 'filled',
  paths: [
    'M12 2v20',
    'm15 19-3 3-3-3',
    'm19 9 3 3-3 3',
    'M2 12h20',
    'm5 9-3 3 3 3',
    'm9 5 3-3 3 3',
  ],
  stroke: 'currentColor',
});
