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
| 7 | stage swap | title opacity 1 -> .7, then image + title replace | <= 0.33 s | on index change | 17.5-22.5 s @3fps |
| 8 | stage progress line | width | 0 -> 100% across the whole stage | linear with scroll | 10-40 s |
| 9 | statement text | translateY per letter, masked by line | 110% -> 0 | ~15 ms per letter, ~0.5 s each, ease-out | 39.5-42.5 s @5fps |
| 10 | large numerals, footer wordmark | gradient sheen | grey -> white sweep | slow loop | 50 s, 96-100 s |
| 11 | cursor | dot with halo | follows pointer | immediate | throughout |
