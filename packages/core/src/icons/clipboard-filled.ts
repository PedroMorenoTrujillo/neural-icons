import { defineIcon } from '../lib/icon-definition.js';

export const iconClipboardFilled = defineIcon({
  name: 'clipboard-filled',
  category: 'action',
  tags: ['clipboard', 'action', 'clipboard-list', 'filled'],
  paths: [
    'M5.5 6h13A1.5 1.5 0 0 1 20 7.5v12A1.5 1.5 0 0 1 18.5 21h-13A1.5 1.5 0 0 1 4 19.5v-12A1.5 1.5 0 0 1 5.5 6zM8.5 11.5h7v1.8h-7zM8.5 15.5h5v1.8h-5z',
    'M8 3h8v5H8zM10 4.5h4V6h-4z',
  ],
  variant: 'filled',
  stroke: 'none',
});
