# Vivek Rajan: portfolio

Next.js 16, React 19, Tailwind 4. Lenis handles smooth scrolling; all other motion is CSS and small observers.

```
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Set `NEXT_PUBLIC_SITE_URL` to the live address before building, so the sitemap, canonical and share links are right.

## Where to edit

| What | File |
|---|---|
| Bio, contact, social links, services, awards, showreel | `data/site.ts` |
| Every video, credit and year | `data/videos.ts` |
| Selected Work artwork | `selectedWork` in `data/videos.ts`, images in `public/work` |
| Breakfast with Champions photos | `champions` in `data/videos.ts`, images in `public/champions` |
| Feature films | `data/filmography.ts`, posters in `public/posters` |
| Photo categories and behind-the-scenes frames | `data/photography.ts` |

Fields set to `null` are unconfirmed and stay hidden until you fill them in.
Photos go in `public/photography/<category>/`, videos in `public/video/`.
To replace the hero reel, overwrite `showreel.mp4`, `showreel-mobile.mp4` and `showreel.jpg`.
