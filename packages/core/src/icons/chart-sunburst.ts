import { defineIcon } from '../lib/icon-definition.js';

export const iconChartSunburst = defineIcon({
  name: 'chart-sunburst',
  category: 'system',
  tags: [
    'chart-sunburst',
    'chart',
    'sunburst',
    'visualización de datos',
    'mostrar una jerarquía radial en anillos',
  ],
  paths: [
    'M21 12a9 9 0 1 1 -18 0a9 9 0 1 1 18 0z',
    'M16 12a4 4 0 1 1 -8 0a4 4 0 1 1 8 0z',
    'M12 3v5M16 12h5M12 16v5M3 12h5',
  ],
  elements: [
    {
      tag: 'circle',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.75,
      linecap: 'round',
      cx: 12,
      cy: 12,
      r: 9,
    },
    {
      tag: 'circle',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.75,
      linecap: 'round',
      cx: 12,
      cy: 12,
      r: 4,
    },
    {
      tag: 'path',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.75,
      linecap: 'round',
      d: 'M12 3v5M16 12h5M12 16v5M3 12h5',
    },
  ],
});
