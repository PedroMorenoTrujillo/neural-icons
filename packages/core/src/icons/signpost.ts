import { defineIcon } from '../lib/icon-definition.js';

export const iconSignpost = defineIcon({
  name: 'signpost',
  category: 'navigation',
  tags: ['signpost', 'mapas y exterior', 'elegir una dirección en un cruce'],
  stroke: 'none',
  transform: 'translate(-0.1424 0.5741) scale(0.0892649)',
  fillRule: 'nonzero',
  paths: [
    'M246 106.65L212.33 69.3a16 16 0 0 0-11.89-5.3H136V32a8 8 0 0 0-16 0v32H40a16 16 0 0 0-16 16v64a16 16 0 0 0 16 16h80v64a8 8 0 0 0 16 0v-64h64.44a16 16 0 0 0 11.89-5.3L246 117.35a8 8 0 0 0 0-10.7M200.44 144H40V80h160.44l28.8 32z',
  ],
});
