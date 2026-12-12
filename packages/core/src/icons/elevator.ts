import { defineIcon } from '../lib/icon-definition.js';

export const iconElevator = defineIcon({
  name: 'elevator',
  category: 'navigation',
  tags: ['elevator', 'viajes y transporte', 'localizar un ascensor'],
  stroke: 'none',
  transform: 'translate(-1.3333 -1.3333) scale(0.1041667)',
  fillRule: 'nonzero',
  paths: [
    'M208 32H48a16 16 0 0 0-16 16v160a16 16 0 0 0 16 16h160a16 16 0 0 0 16-16V48a16 16 0 0 0-16-16m-32 80v96h-40v-96Zm-56 96H80v-96h40Zm88 0h-16V104a8 8 0 0 0-8-8H72a8 8 0 0 0-8 8v104H48V48h160zM152 72a8 8 0 0 1-8 8h-32a8 8 0 0 1 0-16h32a8 8 0 0 1 8 8z',
  ],
});
