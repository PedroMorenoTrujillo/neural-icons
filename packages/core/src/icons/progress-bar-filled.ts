import { defineIcon } from '../lib/icon-definition.js';

export const iconProgressBarFilled = defineIcon({
  name: 'progress-bar-filled',
  category: 'system',
  tags: [
    'progress-bar',
    'progress',
    'bar',
    'interfaz de usuario',
    'mostrar el avance de una tarea en una barra',
    'filled',
  ],
  variant: 'filled',
  stroke: 'none',
  paths: [
    'M4 7.5h16q2 0 2 2v5q0 2-2 2H4q-2 0-2-2v-5q0-2 2-2Z M13 10h6.5v4h-6.5z',
  ],
});
