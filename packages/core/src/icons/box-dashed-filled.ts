import { defineIcon } from '../lib/icon-definition.js';

export const iconBoxDashedFilled = defineIcon({
  name: 'box-dashed-filled',
  category: 'system',
  tags: [
    'box-dashed',
    'cube',
    'package',
    'container',
    'storage',
    'geometry',
    'system',
    'lucide',
    'filled',
  ],
  variant: 'filled',
  paths: [
    'M12 12v3',
    'M12 22v-3',
    'm18.268 18.732 1.732-1a2 2 0 0 0 1-1.733V14',
    'M20.7 7 18 8.552',
    'M21 10V8a2 2 0 0 0-1-1.73l-1.732-1',
    'M3 10V8a2 2 0 0 1 1-1.73l1.732-1',
    'M3.3 7 6 8.552',
    'm5.732 18.732-1.732-1A2 2 0 0 1 3 16v-2',
    'm9.268 20.732 1.732 1a2 2 0 0 0 2-.002l1.732-.998',
    'm9.268 3.27 1.732-1a2 2 0 0 1 2 0l1.732 1',
    'm9.468 10.54 2.533 1.462 2.533-1.463',
  ],
  stroke: 'currentColor',
});
