import { defineIcon } from '../lib/icon-definition.js';

export const iconChessPawnFilled = defineIcon({
  name: 'chess-pawn-filled',
  category: 'system',
  tags: ['chess-pawn', 'piece', 'board game', 'system', 'lucide', 'filled'],
  variant: 'filled',
  paths: [
    'M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z',
    'm14.5 10 1.5 8',
    'M7 10h10',
    'm8 18 1.5-8',
    'M16 6a4 4 0 1 0 -8 0a4 4 0 1 0 8 0z',
  ],
  stroke: 'currentColor',
});
