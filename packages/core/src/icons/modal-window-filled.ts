import { defineIcon } from '../lib/icon-definition.js';

export const iconModalWindowFilled = defineIcon({
  name: 'modal-window-filled',
  category: 'system',
  tags: [
    'modal-window',
    'modal',
    'window',
    'interfaz de usuario',
    'distinguir un diálogo superpuesto de la ventana principal',
    'filled',
  ],
  variant: 'filled',
  stroke: 'none',
  separatePaths: true,
  paths: [
    'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2Z M6.5 7.5h11v9h-11z',
    'M8.6 9h6.8a0.6 0.6 0 0 1 0.6 0.6v0.8a0.6 0.6 0 0 1 -0.6 0.6h-6.8a0.6 0.6 0 0 1 -0.6 -0.6v-0.8a0.6 0.6 0 0 1 0.6 -0.6z',
  ],
  elements: [
    {
      tag: 'path',
      fill: 'currentColor',
      stroke: 'none',
      fillRule: 'evenodd',
      d: 'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2Z M6.5 7.5h11v9h-11Z',
    },
    {
      tag: 'rect',
      fill: 'currentColor',
      stroke: 'none',
      fillRule: 'evenodd',
      x: 8,
      y: 9,
      width: 8,
      height: 2,
      rx: 0.6,
    },
  ],
});
