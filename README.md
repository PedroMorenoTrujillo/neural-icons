# Neural Icons

Framework-agnostic iconography for Neural UI 2.0. Core and the Angular, React, and Vue adapters are published on npm and share one coordinated release version. `0.0.1-next.2` remains available under `next`.

Browse the [icon catalog](https://icons.neuralui.org/) and [installation and usage guide](https://icons.neuralui.org/guide/). Both are available in Spanish from the language switcher. The showcase has a dedicated source repository and uses the published npm packages.

## Packages

- `@neural-icons/core`: immutable TypeScript icon definitions, SVG assets, and per-icon entry points. It has no DOM or framework dependency.
- `@neural-icons/angular`: a standalone Angular 22 component that renders core definitions with deterministic SSR-safe markup.
- `@neural-icons/react`: a React 19 renderer for granular Core definitions.
- `@neural-icons/vue`: a Vue 3.5 renderer for granular Core definitions.

## Design status

The catalog offers outline and filled variants covering navigation, form controls, feedback, overlays, data tables, accounts, communication, files, commerce, media, and charts. Every family has an outline and filled variant. `paperclip` is canonical for attachment; `attach`, `attachment` and `file attachment` are search tags. `filter` is canonical for filtering; `funnel` is a search tag. Neither removed name is a public icon family. The NI-02 base catalog review is recorded in the [internal QA report](docs/qa/NI-02-CORE-DISTRIBUTION-AND-CATALOG-QA.md); the [NI-06 expansion report](docs/qa/NI-06-CATALOG-EXPANSION.md) covers the additional families. The visual language and source workflow are documented in [Iconography](docs/iconography.md); the complete generated list is in [Icon inventory](docs/icon-inventory.md).

The catalog combines original Neural geometry with 248 credited Phosphor families and 1768 families adapted from Lucide. See the [Lucide mapping](docs/lucide-coverage.md) for existing equivalents and additions. See [artwork credits](packages/core/THIRD-PARTY-NOTICES.md) for the upstream names and license.

## Development

Use Node.js 22.22.3 (`.nvmrc`) and npm. The supported Node ranges match the installed Angular 22 toolchain: `^22.22.3 || ^24.15.0 || >=26.0.0`.

```bash
npm ci
npm run generate:icons
npm run check
```

Useful focused commands:

```bash
npx nx test core
npx nx test angular
npx nx build angular
npx nx run angular:verify-package
```

`npm run generate:icons` converts the canonical geometry manifest into individual TypeScript modules, standalone SVG files, name/family types, and the inventory document. `npm run generate:variants` completes the filled companions before refreshing those artifacts. CI should use `npm run check:generated` to reject stale generated artifacts. The current catalog has 4608 entries, 2304 each of `outline` and `filled`.

Every core build also depends on validation. Renamed/removed icons must not leave orphaned generated files; the generator reports these for manual review. Dependency installation uses normal peer resolution; see the [audit](docs/architecture-audit.md) for the verified tooling contract.

`angular:verify-package` packs and extracts both compiled packages into a temporary directory, checks their exports and tree-shaking, and compiles a consumer with Angular AOT without workspace aliases. `node tools/verify-clean-angular-consumer.mjs --registry-only` separately installs Core and Angular from npm and repeats the AOT consumer check.

Internal catalog QA: `node tools/generate-catalog-review.mjs` preserves the historical naming ledger and contact sheets; `node tools/generate-ni06-review.mjs` generates contact sheets for the expanded catalog. Both use representative 16/20/24/32 px previews. `node tools/serve-contact-sheets.mjs` serves the base sheets on loopback. These are review artifacts, not the public showcase.

## Consumption contract

Prefer per-icon imports in product code:

```ts
import { iconSearch } from '@neural-icons/core/icons/search';
```

The Core root contains contracts/types and small helpers only; it exports no icon definitions. Import `@neural-icons/core/catalog` explicitly when all 4608 definitions are required. For one family with both variants, import its two per-icon subpaths.

Angular 22 templates use the standalone component:

```ts
import { Component } from '@angular/core';
import { NeuralIcon } from '@neural-icons/angular';
import { iconSearch } from '@neural-icons/core/icons/search';

@Component({
  imports: [NeuralIcon],
  template: `<neural-icon [icon]="searchIcon" label="Search" />`,
})
export class SearchButton {
  readonly searchIcon = iconSearch;
}
```

Omit `label` when adjacent text already provides the accessible name. Decorative icons render with `aria-hidden="true"`; labeled icons render with `role="img"` and `aria-label`.

Labels are trimmed; empty or whitespace-only labels remain decorative. SVG assets are exposed at `@neural-icons/core/svg/<name>.svg` for asset-aware consumers. Their accessible semantics must be supplied by the consuming application.

## Publishing

Neural Icons uses the [MIT license](LICENSE). The [Core license file](packages/core/LICENSE) also contains the upstream notices for Phosphor, Lucide and Feather. Retain the applicable notices when redistributing artwork. The `latest` npm tag identifies the stable releases of Core, Angular, React, and Vue. A development branch can contain icons that are not in those releases yet. Their versions are prepared together using `npm run release:prepare -- <version>`. The `next` tag remains on `0.0.1-next.2`.

See [coordinated releases](docs/coordinated-releases.md) for the single Core tag, release checks, Core-first order, four npm trusted publishers and automatic showcase deployment.

See [Architecture](docs/architecture.md), [Contributing](CONTRIBUTING.md), and the recorded [architecture decisions](docs/decisions/0001-original-source-and-package-boundaries.md).
