import { defineIcon } from '../lib/icon-definition.js';

export const iconCircle = defineIcon({
  name: 'circle',
  category: 'system',
  tags: [
    'circle',
    'lucideCircle',
    'primitivas gráficas',
    'mostrar un círculo geométrico. en ui v1 se usa para enseñar el grosor del trazo',
  ],
  paths: ['M21 12a9 9 0 1 1 -18 0a9 9 0 1 1 18 0z'],
  elements: [
    {
      tag: 'circle',
      fill: 'none',
      stroke: 'currentColor',
      cx: 12,
      cy: 12,
      r: 9,
      strokeWidth: 1.75,
    },
  ],
});
