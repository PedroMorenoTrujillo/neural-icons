import { defineIcon } from '../lib/icon-definition.js';

export const iconTrafficSignal = defineIcon({
  name: 'traffic-signal',
  category: 'status',
  tags: [
    'traffic-signal',
    'traffic',
    'signal',
    'seguridad y estados',
    'señalar un semáforo',
  ],
  stroke: 'none',
  transform: 'translate(-0.3077 -0.3077) scale(0.0961538)',
  fillRule: 'nonzero',
  paths: [
    'M128 56a32 32 0 1 0 32 32a32 32 0 0 0-32-32m0 48a16 16 0 1 1 16-16a16 16 0 0 1-16 16m0 32a32 32 0 1 0 32 32a32 32 0 0 0-32-32m0 48a16 16 0 1 1 16-16a16 16 0 0 1-16 16m88-40h-16V80h16a8 8 0 0 0 0-16h-16V40a16 16 0 0 0-16-16H72a16 16 0 0 0-16 16v24H40a8 8 0 0 0 0 16h16v64H40a8 8 0 0 0 0 16h16v56a16 16 0 0 0 16 16h112a16 16 0 0 0 16-16v-56h16a8 8 0 0 0 0-16m-32 72H72V40h112z',
  ],
});
