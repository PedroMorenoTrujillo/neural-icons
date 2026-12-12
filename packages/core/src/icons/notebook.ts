import { defineIcon } from '../lib/icon-definition.js';

export const iconNotebook = defineIcon({
  name: 'notebook',
  category: 'system',
  tags: ['notebook', 'ciencia y aprendizaje', 'abrir un cuaderno de notas'],
  stroke: 'none',
  transform: 'translate(-1.3333 -1.3333) scale(0.1041667)',
  fillRule: 'nonzero',
  paths: [
    'M184 112a8 8 0 0 1-8 8h-64a8 8 0 0 1 0-16h64a8 8 0 0 1 8 8m-8 24h-64a8 8 0 0 0 0 16h64a8 8 0 0 0 0-16m48-88v160a16 16 0 0 1-16 16H48a16 16 0 0 1-16-16V48a16 16 0 0 1 16-16h160a16 16 0 0 1 16 16M48 208h24V48H48Zm160 0V48H88v160z',
  ],
});
