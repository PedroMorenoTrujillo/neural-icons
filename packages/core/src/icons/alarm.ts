import { defineIcon } from '../lib/icon-definition.js';

export const iconAlarm = defineIcon({
  name: 'alarm',
  category: 'status',
  tags: [
    'alarm',
    'seguridad y estados',
    'programar un despertador',
    'alarm-clock',
  ],
  stroke: 'none',
  transform: 'translate(0.5716 0.5720) scale(0.0892828)',
  fillRule: 'nonzero',
  paths: [
    'M128 40a96 96 0 1 0 96 96a96.11 96.11 0 0 0-96-96m0 176a80 80 0 1 1 80-80a80.09 80.09 0 0 1-80 80M61.66 37.66l-32 32a8 8 0 0 1-11.32-11.32l32-32a8 8 0 0 1 11.32 11.32m176 32a8 8 0 0 1-11.32 0l-32-32a8 8 0 0 1 11.32-11.32l32 32a8 8 0 0 1 0 11.32M184 128a8 8 0 0 1 0 16h-56a8 8 0 0 1-8-8V80a8 8 0 0 1 16 0v48z',
  ],
});
