# @neural-icons/vue

[English](#quick-start) · [Español](#español)

Vue 3.5 adapter for `@neural-icons/core`. Core owns every icon definition; this package contains only the renderer.

[Browse all icons](https://icons.neuralui.org/) · [Installation and usage](https://icons.neuralui.org/guide/)

Install the matching stable packages:

## Quick start

```bash
npm install @neural-icons/core@latest @neural-icons/vue@latest
```

```vue
<script setup lang="ts">
import { iconSearch } from '@neural-icons/core/icons/search';
import { NeuIcon } from '@neural-icons/vue';
</script>

<template>
  <NeuIcon :icon="iconSearch" />
  <NeuIcon :icon="iconSearch" :size="20" class="toolbar-icon" />
  <NeuIcon :icon="iconSearch" aria-label="Search" />
</template>
```

Import definitions from granular `@neural-icons/core/icons/<name>` paths. The ordinary Vue entry does not import the catalog. `@neural-icons/core/catalog` is a separate, explicit full-catalog opt-in.

`icon` is a required Core definition, already carrying its `outline` or `filled` variant. There is no string-name registry or redundant `variant` prop. `size` defaults to `1em`; explicit `width` and `height` attrs override it independently. Color follows CSS `currentColor` through inheritance, `class`, or `style`.

Icons are decorative by default (`aria-hidden="true"`). Supply `aria-label`, `aria-labelledby`, or `title` for a meaningful standalone image. ARIA names take precedence over `title` to avoid duplicate announcements; `title` alone creates a deterministic SVG `<title>`. Ordinary attributes and event listeners fall through directly to `<svg>`. Geometry-critical attributes, `role` and `aria-hidden` are controlled by the adapter and cannot be overridden by fallthrough attrs.

Vue SSR is supported with `createSSRApp()` and `renderToString()`; the same component hydrates without browser-only runtime code. There is no imperative SVG/ref API: this component deliberately exposes no methods or wrapper node. Vue `>=3.5 <3.6` is a peer dependency; Core is a normal dependency.

The adapter accepts compatible Core 1.x updates, including future icon additions. MIT license; see [LICENSE](LICENSE).

## Español

Renderer de Neural Icons para Vue 3.5. Instala el adaptador y las definiciones compatibles:

```sh
npm install @neural-icons/core @neural-icons/vue
```

Importa `NeuIcon` en `<script setup>` y pasa la definición de un icono mediante `:icon`. El [ejemplo de arriba](#quick-start) muestra el import individual y cómo declarar una etiqueta accesible. El componente se puede usar con SSR y conserva su marcado durante la hidratación.

Consulta el [catálogo](https://icons.neuralui.org/) y la [guía de instalación](https://icons.neuralui.org/guide/).
