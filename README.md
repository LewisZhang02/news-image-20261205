# The World in One Day — 5 December 2026

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/LewisZhang02/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/LewisZhang02/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

Entry for the make.fun contest **"Sum up 5 December's world news in one image"**
(`news-image-20261205`, https://make.fun/bounty/news-image-20261205). One 1024×1024 image summing up Saturday 5 December 2026:
a Fujian tunnel inferno, hostages at Pakistan's Reko Diq mine, a US F-16 down over
the Strait of Hormuz, US envoys racing to end the Ukraine war, Gaza's flooded tent
cities, a fatal explosion at Russia's Sarov nuclear centre, and a global stock
sell-off — pinned on a dot-matrix world map, with the day's market closes and an
"also today" strip. MIT licensed.

## How it works

- `index.html` — the infographic itself (layout, story cards, SVG pictograms, and
  the dot-matrix world map drawn on canvas from latitude-band land spans).
- `render.mjs` — renders `index.html` to `entry.png` with headless Chromium
  (playwright-core). Run it to regenerate the image after editing the page.
- `main.ts` — the hand-in program (Node 22, stdlib only): copies `entry.png` to
  `/output/entry.png` and checks it against the gate limits (≤1 MiB, ≤1024×1024).
- `entry.png` — the generated image (1024×1024, ~415 KB).
- `SOURCES.md` — the news sources behind every fact on the image.

## Run it

```sh
node render.mjs                                   # regenerate entry.png
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # hand-in check
```

## Submission notes

- The program runs offline at grade time; the image is committed in the repo and
  `main.ts` copies it, per the kit's simplest-entry route.
- Repository must be public, created at or after the competition opening, under
  the entrant's GitHub account, with this LICENSE; transcripts bundle required
  (session started after the opening).
- Deadline: 2026-12-07 08:00 CST (2026-12-07T00:00:00Z).
