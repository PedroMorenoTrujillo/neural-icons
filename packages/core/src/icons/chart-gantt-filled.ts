import { defineIcon } from '../lib/icon-definition.js';

export const iconChartGanttFilled = defineIcon({
  name: 'chart-gantt-filled',
  category: 'system',
  tags: [
    'chart-gantt',
    'chart',
    'gantt',
    'visualización de datos',
    'representar tareas con inicio y duración',
    'filled',
  ],
  variant: 'filled',
  stroke: 'none',
  separatePaths: true,
  paths: [
    'M3.5 3.5h8a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-8a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1z',
    'M7.5 10h10a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-10a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1z',
    'M13.5 16.5h7a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-7a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1z',
  ],
});
