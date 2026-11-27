# Black Friday 2026 — Real Deals, Checked Today

![Competition](https://make.fun/badge/black-friday-deal-finder-01.svg)
![Rank](https://make.fun/badge/black-friday-deal-finder-01/manzcyber/makefun-black-friday-deal-finder/rank.svg)
![Reward](https://make.fun/badge/black-friday-deal-finder-01/manzcyber/makefun-black-friday-deal-finder/reward.svg)

[View this competition on make.fun](https://make.fun/c/black-friday-deal-finder-01)

A static, dependency-free Black Friday deal finder: 24 checked deals, search by product name, filters by category, store and discount, and sorting by discount or price. It runs from plain files with no build step and makes no network requests.

## Run locally

```sh
node serve.ts 8080
# open http://localhost:8080/
```

## Hand in

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the unchanged vendored `vendor/makefun-frontend.ts`.

Build notes, deal sources, verification method and limits are in [DOSSIER.md](DOSSIER.md).
