import { defineIcon } from '../lib/icon-definition.js';

export const iconBrowserWindow = defineIcon({
  name: 'browser-window',
  category: 'system',
  tags: [
    'browser-window',
    'browser',
    'window',
    'panel',
    'interfaz de usuario',
    'mostrar una ventana con barra superior',
    'app-window',
  ],
  stroke: 'none',
  transform: 'translate(-0.3077 -0.3077) scale(0.0961538)',
  fillRule: 'nonzero',
  paths: [
    'M216 40H40a16 16 0 0 0-16 16v144a16 16 0 0 0 16 16h176a16 16 0 0 0 16-16V56a16 16 0 0 0-16-16m0 16v32H40V56Zm0 144H40v-96h176z',
  ],
});
