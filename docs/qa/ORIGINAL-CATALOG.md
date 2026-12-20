# Catalog artwork review · batch 01

Local candidate for visual review. Six pairs have new drawings. The other 2,030
families added by #19 and #20 still need work. This is not a release or a
certification of the entire catalog.

## Scope and evidence

[Per-family ledger](catalog-artwork.csv) · [Light and dark contact sheet](original-batch-01.png)

| Checkpoint | Added families | Recorded sources | Candidate pairs | Pending |
| --- | ---: | --- | ---: | ---: |
| e3d474e before #19 | 268 | Outside the two expansions | 0 | Separate provenance review |
| 47c56ec #19 | 268 | 248 Phosphor, 20 unlisted | 3 | 265 |
| 6431567 #20 | 1,768 | 1,750 Lucide, 18 legacy | 3 | 1,765 |

The catalog at cf8136b matches #20. Totals remain 2,304 families and 4,608
glyphs. #19 left existing definitions intact. #20 changed only search tags
on 196 earlier glyphs across 98 families. The two signal-zero credit entries
refer to one canonical family. Search aliases do not establish artwork origin.

The 20 unlisted additions comprise 11 chart families, eight controls and circle.
The earlier repository documentation and credit lists did not establish
another external source for these or the previous 268 families. Their absence
from the credits does not establish independent authorship. Keep all existing
MIT and ISC notices and preserve the release history.

The audit checks historical snapshots, name order, pairing, categories,
tags, variants and unchanged records outside the batch. SHA-256 fingerprints
cover tokenized paths, elements, stroke, fill rule, path grouping and transform.
The separate comparison ignores paint and transforms and checks full ordered
path sequences and elements against all 4,608 baseline definitions. No exact
match connects unlisted families to a credited family. None of the 12 candidate
drawings matches a baseline definition or another candidate by that test.
This cannot detect all equivalent encodings, copied fragments, similar
silhouettes or material outside this repository. It is not proof of authorship.

## Drawing and review notes

Starting from the semantic names, draw directly on the Neural 24-unit grid
with 1.75 rounded outline strokes and separate closed filled surfaces. Do not
import, trace or transform previous artwork. Check the actual generated SVGs
in Chromium on light and dark backgrounds at 16, 20, 24 and 32 CSS pixels.
The 80 px column is for inspection. Bounds checks use SVG geometry, excluding
stroke. The following observations are from inspection of this sheet.

| Family | Construction and small-size review |
| --- | --- |
| backpack | Domed bag, carry loop and inset front pocket. The pocket stays open in filled. The loop is the finest detail at 16 px. |
| coffee | Two steam curls above a low cup and detached saucer. The handle opening remains visible on both backgrounds. |
| gift | Twin bow loops over a wide lid. The negative ribbon separates both halves in filled. |
| cassette-tape | Paired hubs with independent centers above a trapezoid. The hubs read separately at 16 px, with small center dots. |
| microwave | One wave inside a wide door with a narrow control strip. The strip stays distinct from the opening. |
| washing-machine | Two controls above a circular door with a waterline. The dark counter remains separate from the controls. |

Awaiting Pedro's visual review. Only this batch has been inspected here.
No public showcase, device lab or production deployment was involved.

## Reproduce from a full checkout

Run from the root after npm ci. Omit --check to regenerate the ledger after
an intentional change. The batch allowlist and expected counts are fixed for
this checkpoint.

```sh
npm run generate:icons
node tools/audit-original-artwork.mjs --check
npm run verify:release
node tools/verify-original-batch.mjs
node tools/review-original-batch.mjs
```

The consumer installs a local Core archive offline in a temporary project,
compares each changed public icon subpath and SVG with the definitions, and
checks the explicit catalog. The visual tool writes a review image, not a
pixel-diff baseline. Neither command publishes anything.
