import { defineIcon } from '../lib/icon-definition.js';

export const iconFlipHorizontal = defineIcon({
  name: 'flip-horizontal',
  category: 'action',
  tags: ['mirror', 'image', 'square-axis-dashed-vertical'],
  paths: [
    'M12 3.75v2M12 9v6M12 18.25v2M4.25 7.25 9.25 12l-5 4.75V7.25ZM19.75 7.25 14.75 12l5 4.75V7.25Z',
  ],
});
