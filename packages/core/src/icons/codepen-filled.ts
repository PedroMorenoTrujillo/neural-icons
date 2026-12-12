import { defineIcon } from '../lib/icon-definition.js';

export const iconCodepenFilled = defineIcon({
  name: 'codepen-filled',
  category: 'system',
  tags: ['codepen', 'system', 'lucide', 'filled'],
  variant: 'filled',
  paths: [
    'M12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2z',
    'M12 22L12 15.5',
    'M22 8.5 12 15.5 2 8.5',
    'M2 15.5 12 8.5 22 15.5',
    'M12 2L12 8.5',
  ],
  stroke: 'currentColor',
});
