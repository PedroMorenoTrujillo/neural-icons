import { defineIcon } from '../lib/icon-definition.js';

export const iconChalkboard = defineIcon({
  name: 'chalkboard',
  category: 'system',
  tags: [
    'chalkboard',
    'ciencia y aprendizaje',
    'identificar una pizarra docente',
  ],
  stroke: 'none',
  transform: 'translate(1.3333 1.6667) scale(0.0833333)',
  fillRule: 'nonzero',
  paths: [
    'M240 192h-8V56a16 16 0 0 0-16-16H40a16 16 0 0 0-16 16v136h-8a8 8 0 0 0 0 16h224a8 8 0 0 0 0-16M40 56h176v136h-16v-24a8 8 0 0 0-8-8h-72a8 8 0 0 0-8 8v24H72V88h112v48a8 8 0 0 0 16 0V80a8 8 0 0 0-8-8H64a8 8 0 0 0-8 8v112H40Zm144 136h-56v-16h56z',
  ],
});
