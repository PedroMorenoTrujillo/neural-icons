import { defineIcon } from '../lib/icon-definition.js';

export const iconChartLollipop = defineIcon({
  name: 'chart-lollipop',
  category: 'system',
  tags: [
    'chart-lollipop',
    'chart',
    'lollipop',
    'visualización de datos',
    'comparar magnitudes mediante tallos y puntos',
  ],
  paths: [
    'M3 20h18M7.5 19v-5.5M16.5 19V8.5',
    'M10 11a2.5 2.5 0 1 1 -5 0a2.5 2.5 0 1 1 5 0z',
    'M19 6a2.5 2.5 0 1 1 -5 0a2.5 2.5 0 1 1 5 0z',
  ],
  elements: [
    {
      tag: 'path',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.75,
      linecap: 'round',
      d: 'M3 20h18M7.5 19v-5.5M16.5 19V8.5',
    },
    {
      tag: 'circle',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.75,
      linecap: 'round',
      cx: 7.5,
      cy: 11,
      r: 2.5,
    },
    {
      tag: 'circle',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.75,
      linecap: 'round',
      cx: 16.5,
      cy: 6,
      r: 2.5,
    },
  ],
});
