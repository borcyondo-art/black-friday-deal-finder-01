# Black Friday Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/borcyondo-art/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/borcyondo-art/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static deal-finder site: 37 real Black Friday / Cyber Monday deals, each
with its product, store, store link, sale price, usual price, computed
discount, an honest "is it really a deal" verdict with evidence, the source
where its price was read, and the time its price was checked
(27 Nov 2026, 13:27 WIB / 06:27 UTC).

## How the deals were checked

Every deal was shown by a published Black Friday roundup or ad scan that
named the store and both prices, and was re-read on 27 November 2026 via
web search and page reads. Sources are named per deal on its card and in
`app/deals.js`. No product, store, price or link was invented. Discounts
are computed in `app/app.js` from the sale and usual prices. Store links
go to each store's own search page for the exact product named.

Stores: Amazon, Best Buy, Target, Walmart, Kohl's, Macy's, Sephora.
Categories: Electronics, Home & Kitchen, Toys & Games, Beauty, Fashion.

## Run it

```sh
# Serve the site (any static server; app/ at the root)
python3 -m http.server 8080 --directory app
# or: npx serve app

# Build the hand-in output (deterministic: two runs are byte-identical)
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` there with `buildDossier` from
`vendor/makefun-frontend.ts` (the kit's copy, unchanged). The site makes
no network request: all scripts, styles and data are files under `app/`.

## Files

- `main.ts` — hand-in program (Node 22, no dependencies beyond the kit library)
- `app/index.html` — page shell and filter controls
- `app/deals.js` — the 37 checked deals and their sources
- `app/app.js` — rendering, search, filters, sorting, verdicts
- `app/style.css` — original design, responsive + accessible
- `screenshots/` — real renders of this site in a browser
- `vendor/makefun-frontend.ts` — kit dossier library, unchanged

---

<sub>Entered on [make.fun](https://make.fun/?ref=h9p10zvy&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
