import { defineIcon } from '../lib/icon-definition.js';

export const iconDrone = defineIcon({
  name: 'drone',
  category: 'system',
  tags: [
    'drone',
    'quadcopter',
    'uav',
    'aerial',
    'flight',
    'flying',
    'system',
    'lucide',
  ],
  paths: [
    'M9 12a3 3 0 1 1 6 0a3 3 0 1 1 -6 0z',
    'M3 8Q1 1 8 3M5 5L10 10',
    'M16 3Q23 1 21 8M19 5L14 10',
    'M21 16Q23 23 16 21M19 19L14 14',
    'M8 21Q1 23 3 16M5 19L10 14',
  ],
});
