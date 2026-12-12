import { defineIcon } from '../lib/icon-definition.js';

export const iconCircleFilled = defineIcon({
  name: 'circle-filled',
  category: 'system',
  tags: [
    'circle',
    'lucideCircle',
    'primitivas gráficas',
    'mostrar un círculo geométrico. en ui v1 se usa para enseñar el grosor del trazo',
    'filled',
  ],
  variant: 'filled',
  stroke: 'none',
  paths: ['M21.875 12a9.875 9.875 0 1 1 -19.75 0a9.875 9.875 0 1 1 19.75 0z'],
  elements: [
    {
      tag: 'circle',
      fill: 'currentColor',
      stroke: 'none',
      cx: 12,
      cy: 12,
      r: 9.875,
    },
  ],
});
