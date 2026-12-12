import { defineIcon } from '../lib/icon-definition.js';

export const iconToolbox = defineIcon({
  name: 'toolbox',
  category: 'system',
  tags: ['toolbox', 'espacios y hogar', 'localizar un juego de herramientas'],
  stroke: 'none',
  transform: 'translate(0.5714 1.2857) scale(0.0892857)',
  fillRule: 'nonzero',
  paths: [
    'M224 64h-48v-8a24 24 0 0 0-24-24h-48a24 24 0 0 0-24 24v8H32a16 16 0 0 0-16 16v112a16 16 0 0 0 16 16h192a16 16 0 0 0 16-16V80a16 16 0 0 0-16-16M96 56a8 8 0 0 1 8-8h48a8 8 0 0 1 8 8v8H96Zm128 24v32h-32v-8a8 8 0 0 0-16 0v8H80v-8a8 8 0 0 0-16 0v8H32V80Zm0 112H32v-64h32v8a8 8 0 0 0 16 0v-8h96v8a8 8 0 0 0 16 0v-8h32z',
  ],
});
