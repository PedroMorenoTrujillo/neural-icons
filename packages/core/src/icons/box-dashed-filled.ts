import { defineIcon } from '../lib/icon-definition.js';

export const iconBoxDashedFilled = defineIcon({
  name: 'box-dashed-filled',
  category: 'system',
  tags: [
    'box-dashed',
    'cube',
    'package',
    'container',
    'storage',
    'geometry',
    'system',
    'lucide',
    'filled',
  ],
  variant: 'filled',
  paths: [
    'M2 8L2 2L8 2L8 5L5 5L5 8L2 8zM10 2L14 2L14 5L10 5L10 2z',
    'M16 2L22 2L22 8L19 8L19 5L16 5L16 2zM22 10L22 14L19 14L19 10L22 10z',
    'M22 16L22 22L16 22L16 19L19 19L19 16L22 16zM14 22L10 22L10 19L14 19L14 22z',
    'M8 22L2 22L2 16L5 16L5 19L8 19L8 22zM2 14L2 10L5 10L5 14L2 14z',
  ],
  stroke: 'none',
});
