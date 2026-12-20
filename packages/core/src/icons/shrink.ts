import { defineIcon } from '../lib/icon-definition.js';

export const iconShrink = defineIcon({
  name: 'shrink',
  category: 'navigation',
  tags: [
    'shrink',
    'collapse',
    'fold',
    'scale',
    'fullscreen',
    'navigation',
    'lucide',
  ],
  paths: [
    'M19.53 9.63L14.37 9.63L14.37 4.47M14.37 9.63L18.67 5.33',
    'M14.37 19.53L14.37 14.37L19.53 14.37M14.37 14.37L18.67 18.67',
    'M4.47 14.37L9.63 14.37L9.63 19.53M9.63 14.37L5.33 18.67',
    'M9.63 4.47L9.63 9.63L4.47 9.63M9.63 9.63L5.33 5.33',
  ],
});
