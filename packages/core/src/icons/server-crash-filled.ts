import { defineIcon } from '../lib/icon-definition.js';

export const iconServerCrashFilled = defineIcon({
  name: 'server-crash-filled',
  category: 'system',
  tags: [
    'server-crash',
    'cloud',
    'storage',
    'problem',
    'error',
    'system',
    'lucide',
    'filled',
  ],
  variant: 'filled',
  paths: [
    'M6 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2',
    'M6 14H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-2',
    'M6 6h.01',
    'M6 18h.01',
    'm13 6-4 6h6l-4 6',
  ],
  stroke: 'currentColor',
});
