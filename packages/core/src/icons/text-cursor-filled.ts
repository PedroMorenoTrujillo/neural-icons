import { defineIcon } from '../lib/icon-definition.js';

export const iconTextCursorFilled = defineIcon({
  name: 'text-cursor-filled',
  category: 'action',
  tags: [
    'text-cursor',
    'select',
    'caret',
    'type',
    'typing',
    'write',
    'action',
    'lucide',
    'filled',
  ],
  variant: 'filled',
  paths: [
    'M17 22h-1a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4h1',
    'M7 22h1a4 4 0 0 0 4-4',
    'M7 2h1a4 4 0 0 1 4 4',
  ],
  stroke: 'currentColor',
});
