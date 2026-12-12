import { defineIcon } from '../lib/icon-definition.js';

export const iconMove3dFilled = defineIcon({
  name: 'move-3d-filled',
  category: 'navigation',
  tags: [
    'move-3d',
    'move-3-d',
    'arrows',
    'axis',
    'gizmo',
    'coordinates',
    'transform',
    'navigation',
    'lucide',
    'filled',
  ],
  transform: 'translate(0.5 -0.5) scale(1.00000)',
  variant: 'filled',
  paths: ['M5 3v16h16', 'm5 19 6-6', 'm2 6 3-3 3 3', 'm18 16 3 3-3 3'],
  stroke: 'currentColor',
});
