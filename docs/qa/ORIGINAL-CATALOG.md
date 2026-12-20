# Catalog artwork review

Local candidate for visual review. See the ledger for the status of each pair. Pedro approved batches 01–04 (931 pairs at 80cf3ed). Subsequent batches are pending owner review.

## Scope and evidence

[Per-family ledger](catalog-artwork.csv) · [Light and dark contact sheet](original-batch-01.png)

| Checkpoint | Added families | Recorded sources | Batch 01 | Pending after 01 |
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
match connects unlisted families to a credited family. None of the batch 01 candidate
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

Awaiting Pedro's visual review. The table above records batch 01.
No public showcase, device lab or production deployment was involved.

## Reproduce from a full checkout

Run from the root after npm ci. Omit --check to regenerate the ledger after
an intentional change. The allowlist is tools/neural-batches.json.

```sh
npm run generate:icons
node tools/audit-original-artwork.mjs --check
npm run verify:release
node tools/verify-original-batch.mjs
node tools/review-original-batch.mjs
node tools/review-artwork.mjs 02
```

The consumer installs a local Core archive offline in a temporary project,
compares each changed public icon subpath and SVG with the definitions, and
checks the explicit catalog. The visual tool writes a review image, not a
pixel-diff baseline. Neither command publishes anything.

## Batch 02

302 more pairs, 308 cumulative. Custom capitals, enclosed symbols, mathematical and currency signs, receipts, clock hands, dice, tallies and directional controls. The same custom marks are reused across related frames. Checked entry versus exit directions and narrowed the widest enclosed letters. The mobile PDF includes batches 01 and 02. Pass a later batch number to render just that batch. The review script writes to dist/artwork by default. It records alpha coverage and gutters at 16, 20, 24, 32 and 96 pixels. The sheets complement those checks.

18 legacy entries and six other symbol families are held separately for provenance and identity review. Existing credits apply to those and all other unreplaced entries. No brand ownership is claimed.

## Batch 03

364 more pairs, 672 cumulative. Dialogs, files, books, storage, avatars, accounts, connectivity and status modifiers. Corrected missing interior counters in composite cutouts, isolated the wireless arcs, and moved the lightning bolt inside the safe area. Reviewed the Chromium proofs and repeated raster checks after changes.

## Batch 04

259 more pairs, 931 cumulative. Layout, grids, charts, typography, direction and geometry. Checked charts with and without axes, tallies of signal bars, layout orientation, counters and dashed contours. Repositioned low signal levels and increased the zero signal mark for small sizes.

## Batch 05

178 more pairs, 1109 cumulative. Disabled states, devices, fields, folders, calls and history. Repaired the mouse click perimeter, separated dots on undo and redo and offset composite device symbols. All 20 previously unlisted additions now have replacement pairs. Only the first four batches are approved.

## Batch 06

120 more pairs, 1229 cumulative. Weather, plants, audio, video, wireless signals and timekeeping. Corrected the return contours of filled waves, cloud spacing, clock hands and microphone supports. The waveform and radar marks are distinct from the radio signal and recording media.

Pedro approved batches 05 and 06. The audit now guards all 1,229 approved pairs against bd72d061.

## Batch 07

133 more pairs, 1362 cumulative. Git branches, flow and code, type controls, geometry and selection. Removed holes at arrow joins, kept the lower binary digit upright, separated the scale arrow and checked the orientation of insertion commands. Chromium 1,330 samples, Core build and 2,724 granular package identities passed.

## Batch 08

116 more pairs, 1478 cumulative. Drawing tools, communication, ports and shopping. Trimmed the spline at the nodes, cleared the vault spokes and differentiated the link motifs. Chromium 1,160 samples and isolated Core package validation across all 2,956 changed glyphs passed.

## Batch 09

104 more pairs, 1582 cumulative. Food, kitchen, plants and outdoors. Reduced the candy wrapper, cleared the wave between cake layers and improved clover and campsite separation. Chromium passed 1,040 samples on the adjusted artwork. Consumer verified 3,164 granular modules and glyph identities.

## Batch 10

106 more pairs, 1688 cumulative. Buildings, interiors, tools, lighting and household objects. Aligned landmark columns, fixed door modifiers, aligned margins of mop and broom, cleaned heater and bed cutouts. Chromium 1,060 samples and isolated Core package validation across all 3,376 changed glyphs passed.

## Batch 11

105 more pairs, 1793 cumulative. Road, rail, air, water, sports and games. Reduced route arrow, opened cycle hubs and separated the kayak cockpit from the paddles. Chromium 1,050 samples and isolated Core package validation across all 3,586 changed glyphs passed.

## Batch 12

115 more pairs, 1908 cumulative. Faces, people, mobility, gestures, clothing, animals and clinical symbols. Aligned profile proportions, separated switching arrows, rebuilt the squirrel silhouette and adjusted DNA clearance. Chromium 1,150 samples and isolated Core package validation across all 3,816 changed glyphs passed.

## Batch 13

104 more pairs, 2012 cumulative. Identity, documents, education, entertainment, optics, gender symbols, zodiac and currency marks. Adjusted puzzle margins and guitar body. The currency designs use hand-lettered shapes, including NPR and SAR abbreviations. Please check their recognition alongside the music clefs and zodiac before release. Chromium 1,040 samples and isolated Core package validation across all 4,024 changed glyphs passed.
