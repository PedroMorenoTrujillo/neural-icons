import { defineIcon } from '../lib/icon-definition.js';

export const iconRulerDimensionLineFilled = defineIcon({
  name: 'ruler-dimension-line-filled',
  category: 'system',
  tags: [
    'ruler-dimension-line',
    'measurements',
    'centimeters',
    'cm',
    'millimeters',
    'mm',
    'system',
    'lucide',
    'filled',
  ],
  variant: 'filled',
  paths: [
    'M10 15v-3',
    'M14 15v-3',
    'M18 15v-3',
    'M2 8V4',
    'M22 6H2',
    'M22 8V4',
    'M6 15v-3',
    'M4 12H20a2 2 0 0 1 2 2V18a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2V14a2 2 0 0 1 2 -2z',
  ],
  stroke: 'currentColor',
});
