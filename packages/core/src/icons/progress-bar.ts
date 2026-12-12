import { defineIcon } from '../lib/icon-definition.js';

export const iconProgressBar = defineIcon({
  name: 'progress-bar',
  category: 'system',
  tags: [
    'progress-bar',
    'progress',
    'bar',
    'interfaz de usuario',
    'mostrar el avance de una tarea en una barra',
  ],
  paths: [
    'M4.5 8h15a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-15a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2z',
    'M13 8v8',
  ],
  elements: [
    {
      tag: 'rect',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.75,
      linecap: 'round',
      x: 2.5,
      y: 8,
      width: 19,
      height: 8,
      rx: 2,
    },
    {
      tag: 'path',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.75,
      linecap: 'round',
      d: 'M13 8v8',
    },
  ],
});
