# @neural-icons/core

[English](#quick-start) · [Español](#español)

Framework-agnostic, immutable icon definitions for Neural. Import individual icons for the strongest tree-shaking boundary:

[Browse all icons](https://icons.neuralui.org/) · [Installation and usage](https://icons.neuralui.org/guide/)

## Quick start

```sh
npm install @neural-icons/core
```

```ts
import { iconCheck } from '@neural-icons/core/icons/check';
```

The root `@neural-icons/core` exports only types and small universal helpers; it never imports glyphs. Import `@neural-icons/core/catalog` only when the full catalog is intentionally needed. A single family can use separate outline and filled subpaths, so importing one variant does not retain its sibling.

The package ships standalone SVG assets under `svg/`. See the repository documentation for source, authorship, and release policy.

## Español

Definiciones de iconos independientes del framework. Instala el paquete e importa solo la definición que necesites para que el empaquetador pueda excluir el resto.

```sh
npm install @neural-icons/core
```

```ts
import { iconCheck } from '@neural-icons/core/icons/check';
```

Usa la definición con el adaptador de tu framework o integra un SVG de `svg/`. Reserva `@neural-icons/core/catalog` para los casos que necesitan cargar el catálogo completo. Consulta el [catálogo](https://icons.neuralui.org/) y la [guía de instalación](https://icons.neuralui.org/guide/).

## Artwork credits

The package includes original Neural artwork and adaptations of Phosphor, Lucide and Feather icons. See [THIRD-PARTY-NOTICES.md](./THIRD-PARTY-NOTICES.md) and [LICENSE](./LICENSE) for attribution and redistribution terms.
