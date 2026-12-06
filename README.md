# The World on Saturday

![Competition](https://make.fun/badge/news-image-20261205.svg)
![Rank](https://make.fun/badge/news-image-20261205/KembangPasir-dot/news-image-05dec-square/rank.svg)
![Reward](https://make.fun/badge/news-image-20261205/KembangPasir-dot/news-image-05dec-square/reward.svg)

## What it is

**The World on Saturday** is a square 1024×1024 newspaper front page that sums up
5 December 2026 world news in one image. It is the entry for the make.fun
competition `news-image-20261205` — "Sum up 5 December's world news in one image"
($100 pot, top 50).

The front page is a single rendered image, `front_page.png`. All art on it is
original SVG — no photos, no scraped imagery.

## What's on the page

- **29 stories across 11 regions** — USA 8, Ukraine 5, Mideast 4, Asia 4,
  N. Korea 2, Venezuela 1, Global 1, Türkiye 1, Philippines 1, Africa 1,
  Australia 1.
- **3 leads:**
  1. Bitcoin crashes to **$40,833**, its lowest since January 2024.
  2. The Fort Hood shooter is executed by firing squad on 5 December —
     the first US military execution since 1961.
  3. Machado & González together at the Coromoto pilgrimage in Guanare.
- **DATE CHECK** — 13 items verifying the dates behind the stories.
- **A 7-event UTC timeline** of the day.
- **A world map with real coastlines and 13 pins** marking where the stories
  happened.
- **Stat bar** — $40,833 / $5bn / 6,943 / $1.5tn / 9 / 30.

## How the entry program works

`main.ts` is the entry program. It does one job: it copies the rendered
front page (`front_page.png`, sitting next to the program) to the output
directory as `entry.png`, and verifies the copy before reporting success.

It checks, in order, that the source file exists, that it is non-empty, that
it starts with the PNG magic bytes (`89 50 4E 47 0D 0A 1A 0A`), and that the
bytes written to the output directory are identical to the source bytes. It
also checks that the output file size matches the source file size. Any
failure exits non-zero with a clear message.

## How to run it

Requirements: **Node 22**, standard library only, no network access.

```sh
MAKEFUN_OUTPUT_DIR=/path/to/output node main.ts
```

- The output directory is read from the `MAKEFUN_OUTPUT_DIR` environment
  variable. It is created only if it does not already exist — it is never
  deleted or recreated.
- The source image is resolved relative to the entry file itself, so the
  program works from any working directory.
- On success it exits 0 and prints the output path; on any failure it exits
  non-zero with a clear message.
