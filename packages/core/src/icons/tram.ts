import { defineIcon } from '../lib/icon-definition.js';

export const iconTram = defineIcon({
  name: 'tram',
  category: 'navigation',
  tags: [
    'tram',
    'viajes y transporte',
    'consultar la línea de tranvía',
    'tram-front',
  ],
  stroke: 'none',
  transform: 'translate(1.3333 1.3333) scale(0.0833333)',
  fillRule: 'nonzero',
  paths: [
    'M184 48h-48V24h32a8 8 0 0 0 0-16H88a8 8 0 0 0 0 16h32v24H72a32 32 0 0 0-32 32v104a32 32 0 0 0 32 32h8l-14.4 19.2a8 8 0 1 0 12.8 9.6L100 216h56l21.6 28.8a8 8 0 1 0 12.8-9.6L176 216h8a32 32 0 0 0 32-32V80a32 32 0 0 0-32-32M72 64h112a16 16 0 0 1 16 16v40H56V80a16 16 0 0 1 16-16m112 136H72a16 16 0 0 1-16-16v-48h144v48a16 16 0 0 1-16 16m-88-28a12 12 0 1 1-12-12a12 12 0 0 1 12 12m88 0a12 12 0 1 1-12-12a12 12 0 0 1 12 12z',
  ],
});
