import { defineIcon } from '../lib/icon-definition.js';

export const iconTabs = defineIcon({
  name: 'tabs',
  category: 'system',
  tags: ['tabs', 'interfaz de usuario', 'cambiar de panel mediante pestañas'],
  paths: ['M3 9V5.5h7v4h11v9H3ZM12.5 6H20v3.5'],
  elements: [
    {
      tag: 'path',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.75,
      d: 'M3 9V5.5h7v4h11v9H3ZM12.5 6H20v3.5',
    },
  ],
});
