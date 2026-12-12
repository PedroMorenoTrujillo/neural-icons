import { defineIcon } from '../lib/icon-definition.js';

export const iconBedFilled = defineIcon({
  name: 'bed-filled',
  category: 'system',
  tags: ['bed', 'espacios y hogar', 'reservar alojamiento', 'filled'],
  variant: 'filled',
  stroke: 'none',
  transform: 'translate(0.6667 1.3333) scale(0.0833333)',
  fillRule: 'nonzero',
  paths: [
    'M216 72H32V48a8 8 0 0 0-16 0v160a8 8 0 0 0 16 0v-32h208v32a8 8 0 0 0 16 0v-96a40 40 0 0 0-40-40M32 88h72v72H32z',
  ],
});
