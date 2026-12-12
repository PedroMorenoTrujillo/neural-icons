import { defineIcon } from '../lib/icon-definition.js';

export const iconVault = defineIcon({
  name: 'vault',
  category: 'status',
  tags: ['vault', 'seguridad y estados', 'guardar objetos de valor'],
  stroke: 'none',
  transform: 'translate(-0.3077 -1.0769) scale(0.0961538)',
  fillRule: 'nonzero',
  paths: [
    'M216 40H40a16 16 0 0 0-16 16v136a16 16 0 0 0 16 16h16v16a8 8 0 0 0 16 0v-16h112v16a8 8 0 0 0 16 0v-16h16a16 16 0 0 0 16-16V56a16 16 0 0 0-16-16m0 152H40V56h176v64h-16.68a48 48 0 1 0 0 16H216zm-50.16-72a16 16 0 1 0 0 16H183a32 32 0 1 1 0-16z',
  ],
});
