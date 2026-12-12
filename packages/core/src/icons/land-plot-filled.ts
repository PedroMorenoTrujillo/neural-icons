import { defineIcon } from '../lib/icon-definition.js';

export const iconLandPlotFilled = defineIcon({
  name: 'land-plot-filled',
  category: 'system',
  tags: [
    'land-plot',
    'area',
    'surface',
    'square metres',
    'allotment',
    'parcel',
    'system',
    'lucide',
    'filled',
  ],
  variant: 'filled',
  paths: [
    'm12 8 6-3-6-3v10',
    'm8 11.99-5.5 3.14a1 1 0 0 0 0 1.74l8.5 4.86a2 2 0 0 0 2 0l8.5-4.86a1 1 0 0 0 0-1.74L16 12',
    'm6.49 12.85 11.02 6.3',
    'M17.51 12.85 6.5 19.15',
  ],
  stroke: 'currentColor',
});
