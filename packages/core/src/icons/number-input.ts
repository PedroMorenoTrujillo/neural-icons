import { defineIcon } from '../lib/icon-definition.js';

export const iconNumberInput = defineIcon({
  name: 'number-input',
  category: 'system',
  tags: [
    'number-input',
    'number',
    'input',
    'interfaz de usuario',
    'ajustar un valor con los controles de suma y resta',
  ],
  paths: [
    'M4.5 6h15a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-15a2 2 0 0 1 -2 -2v-8a2 2 0 0 1 2 -2z',
    'M5.5 12h4M14 12h4M16 10v4',
  ],
  elements: [
    {
      tag: 'rect',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.75,
      linecap: 'round',
      x: 2.5,
      y: 6,
      width: 19,
      height: 12,
      rx: 2,
    },
    {
      tag: 'path',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.75,
      linecap: 'round',
      d: 'M5.5 12h4M14 12h4M16 10v4',
    },
  ],
});
