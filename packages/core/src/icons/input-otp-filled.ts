import { defineIcon } from '../lib/icon-definition.js';

export const iconInputOtpFilled = defineIcon({
  name: 'input-otp-filled',
  category: 'system',
  tags: [
    'input-otp',
    'input',
    'otp',
    'interfaz de usuario',
    'introducir un código de un solo uso en celdas separadas',
    'filled',
  ],
  variant: 'filled',
  stroke: 'none',
  separatePaths: true,
  paths: [
    'M2 6.5h6v11h-6Z M4 10h2v4h-2z',
    'M9 6.5h6v11h-6Z M11 10h2v4h-2z',
    'M16 6.5h6v11h-6Z M18 10h2v4h-2z',
  ],
});
