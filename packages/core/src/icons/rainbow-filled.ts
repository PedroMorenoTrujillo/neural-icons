import { defineIcon } from '../lib/icon-definition.js';

export const iconRainbowFilled = defineIcon({
  name: 'rainbow-filled',
  category: 'status',
  tags: ['rainbow', 'tiempo y energía', 'mostrar arcoíris', 'filled'],
  variant: 'filled',
  stroke: 'none',
  transform: 'translate(1.3333 2.0000) scale(0.0833333)',
  fillRule: 'nonzero',
  paths: [
    'M128 48A120.13 120.13 0 0 0 8 168v16a8 8 0 0 0 8 8h224a8 8 0 0 0 8-8v-16A120.13 120.13 0 0 0 128 48m32 128a8 8 0 0 1-8-8a24 24 0 0 0-48 0a8 8 0 0 1-16 0a40 40 0 0 1 80 0a8 8 0 0 1-8 8m32 0a8 8 0 0 1-8-8a56 56 0 0 0-112 0a8 8 0 0 1-16 0a72 72 0 0 1 144 0a8 8 0 0 1-8 8m32 0a8 8 0 0 1-8-8a88 88 0 0 0-176 0a8 8 0 0 1-16 0a104 104 0 0 1 208 0a8 8 0 0 1-8 8z',
  ],
});
