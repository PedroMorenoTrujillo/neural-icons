import { defineIcon } from '../lib/icon-definition.js';

export const iconHandFilled = defineIcon({
  name: 'hand-filled',
  category: 'action',
  tags: [
    'hand',
    'wave',
    'move',
    'mouse',
    'grab',
    'welcome',
    'action',
    'lucide',
    'filled',
  ],
  transform: 'translate(0.053 0) scale(1.00000)',
  variant: 'filled',
  paths: [
    'M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2',
    'M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2',
    'M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8',
    'M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15',
  ],
  stroke: 'currentColor',
});
