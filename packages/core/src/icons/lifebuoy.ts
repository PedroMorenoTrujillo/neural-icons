import { defineIcon } from '../lib/icon-definition.js';

export const iconLifebuoy = defineIcon({
  name: 'lifebuoy',
  category: 'status',
  tags: [
    'lifebuoy',
    'seguridad y estados',
    'mostrar un punto de salvamento',
    'life-buoy',
  ],
  paths: [
    'M3 12a9 9 0 1 1 18 0a9 9 0 1 1 -18 0z',
    'M7.5 12a4.5 4.5 0 1 1 9 0a4.5 4.5 0 1 1 -9 0z',
    'M8 4L10 8M16 4L14 8',
    'M20 8L16 10M20 16L16 14',
    'M16 20L14 16M8 20L10 16',
    'M4 16L8 14M4 8L8 10',
  ],
});
