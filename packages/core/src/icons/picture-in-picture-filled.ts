import { defineIcon } from '../lib/icon-definition.js';

export const iconPictureInPictureFilled = defineIcon({
  name: 'picture-in-picture-filled',
  category: 'media',
  tags: [
    'picture-in-picture',
    'display',
    'play',
    'video',
    'pop out',
    'always on top',
    'media',
    'lucide',
    'filled',
  ],
  transform: 'translate(0 -0.5) scale(1.00000)',
  variant: 'filled',
  paths: [
    'M2 10h6V4',
    'm2 4 6 6',
    'M21 10V7a2 2 0 0 0-2-2h-7',
    'M3 14v2a2 2 0 0 0 2 2h3',
    'M13 14H21a1 1 0 0 1 1 1V20a1 1 0 0 1 -1 1H13a1 1 0 0 1 -1 -1V15a1 1 0 0 1 1 -1z',
  ],
  stroke: 'currentColor',
});
