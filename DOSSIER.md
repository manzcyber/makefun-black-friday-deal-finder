# Dossier — build notes, sources, verification and limits

## Build notes

- Node 22+ program: `main.ts` copies `app/` and `screenshots/` to `MAKEFUN_OUTPUT_DIR` (or `/output`) and writes `dossier.json` with the kit's unchanged `vendor/makefun-frontend.ts`. `serve.ts` is a local static server for testing only.
- `app/` has no build step and loads only local files: `index.html` (header, stats strip, controls), `style.css` (layout and responsive rules), `deals.js` (the 24 deals as a data module), `logic.js` (verdicts, source labels, stats, filtering and sorting), `cards.js` (card markup), and `main.js` (control state and rendering). System fonts are used; there are no images, frameworks or runtime fetches.
- Search matches product names only. Category, store and discount filters combine with search; discount choices are all, 40%+ and 25%+. Sorting is biggest discount first with lowest price as the tie-break, or lowest price first. The board starts with all 24 deals, so no screenshot needs an empty state.
- The stats strip is computed from the data: 24 deals, 8 categories, 5 stores, 55% biggest discount and $8,179.02 total savings.
- Every card shows the product, store, exact store-product link, sale price, usual price, discount, category, 27 Nov 2026 16:00 WIB check time, a Verified/Reported badge with its source, and a coloured REAL DEAL / GOOD DEAL / WEAK badge. REAL DEAL means 25% off or more, GOOD DEAL is 15–24%, and WEAK is under 15%.
- `shots.json` records the four rendered views. They were captured from the running site in Brave 158 headless using DevTools `Page.captureScreenshot` after `window.__shotReady` became true; Brave's `--screenshot` CLI flag hung in this Windows environment. No screenshot was edited, composited or borrowed.
- Verification: a Node check compared all 24 records with the supplied JSON, checked discounts against both prices, filter counts, both sorts, card rendering and badge coverage. Brave DevTools checks confirmed 24 cards on load, working search and every filter, both sorts, reset, a single-column phone layout, no horizontal overflow, no browser errors and no external network requests.

## Deal sources and verification split

- All 24 products, stores, product URLs, prices, categories and confidence levels come from the research supplied for this build, checked at approximately 16:00 WIB on 27 Nov 2026. Prices are USD. They were used exactly as supplied; none was changed or invented.
- 10 deals are labelled **Verified**: the supplied research read the sale price directly on the live store page (9 at Best Buy, 1 at Walmart). Their cards say “Verified · Live store page”.
- 14 deals are labelled **Reported**: the supplied research corroborated the price across independent deal roundups rather than a direct live store read, because store pages (notably Amazon, and also some Walmart, Dell and Google Store pages) resisted automated reading. Their cards say “Reported · Deal roundups · store page blocked”.
- The “really a deal” signal is evidence-based but limited: it uses the discount computed from the two displayed prices plus the Verified/Reported source badge. It is not a claim about a verified historical low.

## Limits

- No live price re-check was performed while building the site. If a store changed a price after 27 Nov 2026 16:00 WIB, this static board still shows the researched price and the original check time.
- Automated store-page reads were blocked for the Reported rows, so the site does not claim those prices were read from those stores; it names corroborating roundups instead of naming a specific article that was not individually re-read here.
- The deal board is a snapshot. It cannot know current stock, expiring coupons, regional prices, taxes, shipping costs, or whether a sale has ended.
- Store links are ordinary links; clicking one leaves the static site. The site itself loads nothing from any other origin.
