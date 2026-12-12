import { defineIcon } from '../lib/icon-definition.js';

export const iconDoor = defineIcon({
  name: 'door',
  category: 'system',
  tags: ['door', 'espacios y hogar', 'localizar una puerta'],
  stroke: 'none',
  transform: 'translate(0.5714 0.5714) scale(0.0892857)',
  fillRule: 'nonzero',
  paths: [
    'M232 216h-24V40a16 16 0 0 0-16-16H64a16 16 0 0 0-16 16v176H24a8 8 0 0 0 0 16h208a8 8 0 0 0 0-16M64 40h128v176H64Zm104 92a12 12 0 1 1-12-12a12 12 0 0 1 12 12z',
  ],
});
