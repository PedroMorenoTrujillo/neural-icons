import { defineIcon } from '../lib/icon-definition.js';

export const iconSignpostBigFilled = defineIcon({
  name: 'signpost-big-filled',
  category: 'navigation',
  tags: [
    'signpost-big',
    'navigation',
    'direction',
    'arrow',
    'wayfinding',
    'guide',
    'lucide',
    'filled',
  ],
  variant: 'filled',
  paths: [
    'M10 9H4L2 7l2-2h6',
    'M14 5h6l2 2-2 2h-6',
    'M10 22V4a2 2 0 1 1 4 0v18',
    'M8 22h8',
  ],
  stroke: 'currentColor',
});
