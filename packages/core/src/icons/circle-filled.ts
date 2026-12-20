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
  paths: ['M2.375 12a9.625 9.625 0 1 1 19.25 0a9.625 9.625 0 1 1 -19.25 0z'],
  stroke: 'none',
});
