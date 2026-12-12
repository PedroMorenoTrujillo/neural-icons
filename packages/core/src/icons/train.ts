import { defineIcon } from '../lib/icon-definition.js';

export const iconTrain = defineIcon({
  name: 'train',
  category: 'navigation',
  tags: [
    'train',
    'viajes y transporte',
    'consultar un servicio ferroviario',
    'train-front',
  ],
  stroke: 'none',
  transform: 'translate(0.5714 -0.1429) scale(0.0892857)',
  fillRule: 'nonzero',
  paths: [
    'M184 24H72a32 32 0 0 0-32 32v128a32 32 0 0 0 32 32h8l-14.4 19.2a8 8 0 1 0 12.8 9.6L100 216h56l21.6 28.8a8 8 0 1 0 12.8-9.6L176 216h8a32 32 0 0 0 32-32V56a32 32 0 0 0-32-32M56 120V80h64v40Zm80-40h64v40h-64ZM72 40h112a16 16 0 0 1 16 16v8H56v-8a16 16 0 0 1 16-16m112 160H72a16 16 0 0 1-16-16v-48h144v48a16 16 0 0 1-16 16m-88-28a12 12 0 1 1-12-12a12 12 0 0 1 12 12m88 0a12 12 0 1 1-12-12a12 12 0 0 1 12 12z',
  ],
});
