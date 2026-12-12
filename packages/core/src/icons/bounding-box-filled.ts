import { defineIcon } from '../lib/icon-definition.js';

export const iconBoundingBoxFilled = defineIcon({
  name: 'bounding-box-filled',
  category: 'action',
  tags: [
    'bounding-box',
    'bounding',
    'box',
    'interacción y accesibilidad',
    'mostrar los límites de un objeto',
    'filled',
  ],
  variant: 'filled',
  stroke: 'none',
  transform: 'translate(-1.3333 -1.3333) scale(0.1041667)',
  fillRule: 'nonzero',
  paths: [
    'M208 96a16 16 0 0 0 16-16V48a16 16 0 0 0-16-16h-32a16 16 0 0 0-16 16v8H96v-8a16 16 0 0 0-16-16H48a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h8v64h-8a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h32a16 16 0 0 0 16-16v-8h64v8a16 16 0 0 0 16 16h32a16 16 0 0 0 16-16v-32a16 16 0 0 0-16-16h-8V96Zm-24 64h-8a16 16 0 0 0-16 16v8H96v-8a16 16 0 0 0-16-16h-8V96h8a16 16 0 0 0 16-16v-8h64v8a16 16 0 0 0 16 16h8z',
  ],
});
