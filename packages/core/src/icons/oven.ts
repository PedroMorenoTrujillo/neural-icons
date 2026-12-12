import { defineIcon } from '../lib/icon-definition.js';

export const iconOven = defineIcon({
  name: 'oven',
  category: 'system',
  tags: ['oven', 'espacios y hogar', 'identificar un horno'],
  stroke: 'none',
  transform: 'translate(-1.3333 -1.3333) scale(0.1041667)',
  fillRule: 'nonzero',
  paths: [
    'M208 32H48a16 16 0 0 0-16 16v160a16 16 0 0 0 16 16h160a16 16 0 0 0 16-16V48a16 16 0 0 0-16-16m0 176H48V48h160zM72 76a12 12 0 1 1 12 12a12 12 0 0 1-12-12m44 0a12 12 0 1 1 12 12a12 12 0 0 1-12-12m44 0a12 12 0 1 1 12 12a12 12 0 0 1-12-12m24 28H72a8 8 0 0 0-8 8v72a8 8 0 0 0 8 8h112a8 8 0 0 0 8-8v-72a8 8 0 0 0-8-8m-8 72H80v-56h96z',
  ],
});
