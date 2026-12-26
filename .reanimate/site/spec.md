# Vivek Rajan site: motion spec

- **Target**: `WhatsApp Video 2026-12-13 at 7.56.31 PM.mp4` (100.6 s, 2558x1238, 30 fps), the whole page
- **Destination**: `components/*`, `app/globals.css` (Next.js, CSS, Lenis)
- **Fidelity**: mixed. Motion-faithful to the reference; Vivek's copy, type, images and extra sections are additions

| # | element | property | from -> to | timing (from frames) | source |
|---|---|---|---|---|---|
| 1 | loader bar, top centre | width | 10% -> 85% -> 100% | 0.4 s, hold, full at 2.0 s | 0-3 s @5fps |
| 2 | loader | visibility | on -> off | gone between 2.6 and 2.8 s, near-cut | 0-3 s @5fps |
| 3 | nav wordmark | opacity | 0 -> 1 | on first scroll; MENU pill leaves at the same time | 4-10 s |
| 4 | top edge | blur | content blurs as it passes under the nav | scroll-linked, top ~12% of viewport | 4-10 s |
| 5 | 2x2 tiles | static skew | whole grid ~-9deg, contents upright | scrolls with page | 4-10 s |
| 6 | project stage | pinned | one project per ~1 viewport of scroll | scroll-linked | 10-40 s |
| 7 | stage swap | old title fades and blurs; image dips to black ~0.13 s; new image hard-cuts in; new title drops ~18px from blur to sharp | 0.20 s in all | on index change | 18.6-19.4 s @30fps |
| 8 | stage progress line | width | 0 -> 100% across the whole stage | linear with scroll | 10-40 s |
| 9 | statement text | translateY per word, masked by line | 110% -> 0 | ~75 ms per word, ~0.45 s each, ease-out | 40.0-41.6 s @30fps |
| 10 | large numerals, footer wordmark | gradient sheen | grey -> white sweep | slow loop | 50 s, 96-100 s |
| 11 | cursor | dot with halo | follows pointer | immediate | throughout |

## Verification (reference vs built site, 1279x619)

| motion | reference | site | result |
|---|---|---|---|
| loader bar full | 2.08 s | 2.00 s | pass (80 ms limit) |
| loader gone | 2.72 s | 2.76 s | pass |
| statement text | word by word, ~75 ms apart | word by word, 75 ms apart | pass |
| project change, title fade to new image | ~0.20 s, through black | ~0.20 s, through black | pass |

Differences kept: the hero name rises letter by letter (asked for in the brief; the reference shows it at once),
and the statement reveals as one run, where the reference starts each line as it scrolls in.
