# Personal Grocery Tracker

A mobile-first, installable local-first PWA for Costco and Sprouts. Plain HTML/CSS/JavaScript with no runtime packages, backend, API keys, database or subscription. Green anchors actions and the selected section; Costco buttons use cranberry. Twelve labeled category colors and local SVG icons identify food types. Georgia headings pair with native system text. Five accessible tabs support touch and keyboard navigation. Controls have no motion.

## Run

Node.js 20+: `npm test`, then `npm run build`. Build output is `dist/`. Serve with a static HTTP server; install/offline support requires HTTPS or localhost. Application files are copied, not bundled.

## Features

- Shopping: grouped lists, checkboxes, editable amounts/units/prices/notes, favorites, priorities, product reference photos, barcode field, safe deletion, search, filters, tile/list display, shop mode, aisle order, reusable lists and multiline paste.
- Buy again: prior items, receipt-backed suggestions, repeat-purchase filter, historical prices, receipt details, completed trips, one-tap re-add.
- Budget: optional per-store budgets; estimated list and picked-up totals; missing-price count. Decimal amounts × unit prices, rounded per line to cents. Taxes/fees excluded. Old discounts are never assumed current.
- Pantry: manual Have/Low/Out and optional expiry; Finish trip archives selected items and adds them to Pantry. Historical receipts do not populate Pantry automatically.
- Meals: 119 regular recipes in a paginated photo grid, with search, type, protein, and collection filters. Cards expose separate Costco and Sprouts quick-add buttons; tap a photo or title for the complete recipe and adjustable 1–100 servings. Select cards across pages and filters to preview combined shopping requirements. Each scheduled calendar entry uses its own servings and contribution. Re-adding a recipe updates its quantities without counting it twice. Compatible units consolidate; incompatible units remain explicit. Confirmed pantry stock is subtracted from recipe needs (buy = need − have, matched by the written rules in `docs/inventory-contract.md` §6); fully covered ingredients and cooking water are skipped, lines whose units cannot compare are flagged, and manual or priced shopping quantities stay intact. The chili base and other regular recipes remain editable.
- Share: native device share or text copy, both snapshots; no real-time sync. This app does not send lists by itself.
- Voice: browser speech with explicit user prompt where supported; keyboard dictation fallback. Barcode photo detection: browser capability only, otherwise manual code; no online product lookup.
- Family: six original family cards with eight byte-identical handwritten photos. Read-only recipes and per-recipe grocery checkboxes stay outside regular Shopping, Buy again, Pantry, templates, and meal-plan additions. Checkbox state survives reload/backup. Photos display upright without altering their bytes. Original ingredient notes and alternatives stay intact. One Pie Crust transcription correction was explicitly approved against the photo: 3/4 C + 2 T Crisco (14 T).
- Storage: device-local state, validated backups, once-only v1 migration and receipt merge. Original localStorage key is retained. Errors preserve original data and stop editing.

## Recipe collection

family-recipes.js holds original family content and the approved photo transcription correction; family-model.js constrains checklist-only writes, and family-view.js renders cards. Family records are never seeded into regular recipes or purchase history.

`starter-recipes.js` holds curated input separately from stable shopping controls in `recipe-model.js`. Seed IDs remain stable so upgrades and reloads preserve edits, including renamed recipes. Legacy v2 recipes remain readable; invalid older ingredient measures require editing before ingredient buttons become available. Recipe edits keep their ID, so scheduled meals keep working.

All eight requested dishes plus four whole-food fill-ins are present. The lettuce-wrap flavor base was recovered from earlier context and adapted from ground chicken to diced thighs. Pumpkin pies preserve the saved card amounts. Hero wraps are explicitly flagged as the requested exception to organic/minimal processing; no organic certification was verified. Dolce/Greenfield dishes are original adaptations with source links, not endorsements. Wild fish and mineral ingredients do not receive invented organic claims.

## Receipt data

`receipt-catalog.js` is an empty import boundary. Private per-run receipt input is a separate local JSON file; never commit or host it. `model.js` holds stable data controls and validation. `2026-10-09_Feature_Benchmark_v1.md` for the five-app/25-feature mapping. Source contains no receipt purchase history, raw PDFs, membership/payment identifiers or delivery addresses. Import receipts through Buy again → Import receipts; file contents are read locally, merged once, and persisted on-device.

## Deployment

Live: https://pokerbrainupgrade-a11y.github.io/grocery-tracker/ (GitHub Pages, public repo `pokerbrainupgrade-a11y/grocery-tracker`).
Pushing to `main` deploys: `.github/workflows/deploy.yml` installs, runs `npm test`, runs `npm run build` and publishes `dist/`. A failing test stops the deploy. No other branch deploys.
The app lives under `/grocery-tracker/`, so every path stays relative: the manifest `id`, `start_url` and `scope` are `./`, and `tests/pages.test.mjs` fails on any root path. Pages cannot send HTTP headers; the content security policy and `no-referrer` policy are `<meta>` tags in `index.html`. `frame-ancestors` and `X-Content-Type-Options: nosniff` cannot be set that way: accepted limit.
Vercel is retired (2026-11-30): no `vercel.json`, no Vercel commands. Pre-migration history and unmerged branches stay in the private archive repo `pokerbrainupgrade-a11y/personal-grocery-tracker`; never push them here. Never commit `*.local` or `.env*` files (`.gitignore` blocks them).
Each web address has its own device storage, so this address started empty; Export backup / Import backup moves data between addresses.

Cache name is versioned in `sw.js`; increment on app revisions. Installation caches the whole app, then activates the new version. An already open older app may need another reload to show the update.

## Walk test

A no-memory agent should orient from this file, run tests/build, read the audit, then:
1. Confirm seven original Costco seed items on a fresh device. Import a valid local receipt JSON and verify product counts; old device keeps existing items and receives missing imported products once.
2. Edit amount and unit price; check item; reload. Confirm persistence and correct totals.
3. Favorite an item, browse Buy again, re-add twice. Confirm no duplicate and favorite remembered.
4. Mark item At home; set Low; restock. Confirm both views and persistence.
5. In Meals confirm 119 regular recipes across ten pages (nine of 12, then 11). Saved Videos shows 85; Healthy shows twelve and AIP shows ten; Family has no regular recipe cards. Open a recipe and choose eight servings. While Costco is selected, tap Add to Sprouts on Chicken Thigh Lettuce Wraps twice, and confirm duplicate-safe needed items. Mark a matching ingredient Have and confirm it skips. Check pumpkin totals (butter 6 tbsp equivalent, maple 1/3 cup + 2 tbsp, vanilla 1.5 tsp). Edit chili and reload; confirm the edit persists without a duplicate seed. Schedule a saved recipe and confirm its ID survives editing.
6. In Family confirm six cards and eight original photos (Peach Cobbler and Best White Bread each have two). Check a family grocery row, reload, and confirm its tick persists. Regular lists, catalog, pantry and meal dropdown must stay unchanged. Verify the original photos can open separately.
7. Finish a test trip; confirm history and Pantry. Export/import backup and verify all sections.
8. Check 320/375/390/430px widths, keyboard arrows/Home/End on the tabs, visible focus, both store buttons at eight servings, install on phone, open online then reopen offline.
9. Write findings and exact deployment commit to the verification report. Claim no check without evidence.

Gate: 0 failed tests, 5/5 receipt subtotals reconciled, actual browser persistence, mobile/installed limitations named. Date: October 9, 2026 America/Phoenix.

## Healthy Meals and AIP Meals (V6)

Meals includes the twelve existing recipes, ten owner-supplied Healthy Meals recipes and ten owner-supplied AIP Meals recipes. Use the Collection and Protein filters together; AIP has no separate navigation tab. Family remains separate. Cards retain original ingredient wording and numbered instructions alongside scaled shopping measures. AIP cards carry “Core AIP Elimination,” the original full cooking-time text and the packaged-product label checks.

Choose 1–100 whole servings per card. Unspecified amounts remain unspecified. Select several cards to preview their combined requirements, or add cards individually. Costco and Sprouts are independent. Requirements from different recipes accumulate; repeat additions of the same recipe replace its previous serving contribution. Each calendar entry has its own contribution, so scheduling the same recipe twice counts both meals. Compatible units combine. Different measures remain explicit, and different product names/sourcing requirements stay separate. Manual or priced shopping amounts are preserved with a visible “Recipes need” note and in shared list text. Delete a grocery row to clear its recipe contributions when starting a new plan. Pantry Have items and cooking water retain their existing skip behavior.

New modules are static data and native JavaScript; no new service, dependency or paid feature. The existing local-storage key and backup format remain compatible. The service worker includes the new modules for offline use.

## Photo gallery (V7)

The Meals gallery has two columns on phones, three from 820px, and four from 1100px, with twelve cards per page. Search and filter changes return to page one. Recipe selections survive page and filter changes. Photos and titles open a native dialog with keyboard focus containment, Escape-to-close support, full original ingredients/instructions, and servings controls. Invalid servings disable both ingredient buttons. The calendar, recipe editor, and standards are below the grid in disclosures.

`recipe-art.js` maps the 32 stable recipe IDs to unique cells in two local PNG photo atlases. `recipe-view.js` renders compact cards and uses an SVG viewBox to display each cell without changing the generated image. Images are explicitly labeled AI-generated serving inspiration; custom recipes use a neutral fallback. Family uses its original photographs and isolated checklists. No recipe source, grocery model, storage key, or Family file changed. Buttons use solid evergreen/cranberry colors, bevel highlights, lower edges, and soft shadows. There is no added animation, dependency, tracking, or image service.

New photos total 7,483,419 bytes and are cached with the app. First installation needs a connection long enough to download all assets. The owner authorized V7 recovery, GitHub push, and Vercel production deployment on October 10, 2026. See `2026-10-10_V7_Deployment_Verification_v1.md` for current release evidence and verification limits; the October 9 visual report records the original draft checks.

## Saved Videos (V8)

Meals adds an 84-recipe Saved Videos collection, extracted on November 30, 2026 from the owner's Facebook saved videos. `facebook-recipes.js` holds the records (`FACEBOOK_RECIPES`, IDs `fb-20261130-*`); `import/2026-11-30_Facebook_Recipes_Manifest_v1.md` records what was checked, kept, watch-listed and excluded. The data is frozen: names, ingredients, amounts, notes, links, servings and minutes are not edited in this repository. One exception: on 2026-11-30, 11 cocktail rows (Cannoli Espresso Martini, Polyjuice Cocktail, Bubbling Witches Brew) changed `oz` to `fl oz`, with their matching original ingredient lines, so the liquids count as volume. Later additions carry their own date in the ID: `fb-20261215-japanese-lemon-bread` (Chef Kaito, Full) was added on 2026-12-15, making 85.

Nothing is invented. An amount the video did not state is stored as `| taste | to taste` and shows as “amount not specified”; adding the recipe puts the ingredient on the list without a quantity. Each record carries `sourceCompleteness`: Full (12, amounts and method), Ingredients (49, no amounts) or Partial (23, some ingredients only). Check the video before shopping for anything not Full. Placeholder servings and minutes are named in each record's notes.

`recipe-art.js` has no cells for these IDs, so Saved Videos cards use the neutral photo fallback; no art is added. Devices that already have data receive the new recipes on their next load, matched by ID or name, so edits are kept and nothing duplicates. Saved Videos shipped with service-worker cache `grocery-v8-saved-videos`; the Pantry Math sprint (2026-12-03) ships `grocery-v9-pantry-math`; the current name is in `sw.js`. See `2026-11-30_Saved_Videos_Recipes_Verification_v1.md`.

## Guided cooking (2026-12-14)

Every recipe, Family cards included, opens a cooking card from **Start cooking**: an overview, an optional
"Choose how much" step (servings and recipe variations), ingredient and equipment checklists, then one step at
a time with timers, temperatures, a "Kitchen note" where help was added, an "Original wording" toggle and tappable
cooking terms. Progress, checks and timers are saved per recipe on the device, survive a reload and are part of
the backup. Cooking never changes stock, lists or the planner; Family ingredients never enter them.

**Guides.** `guides/*.js` hold one hand-written guide per recipe (125), joined in `guides/index.js`.
`guide-model.js` uses a guide only when its `source` hash matches the recipe's ingredients and notes
(`sourceHash`) and `validGuide` passes; otherwise the card falls back to the automatic parser, and an edited
recipe says "Built from your edited version". The source recipe files are never edited to fit a guide.

**Adding a guide for a new recipe.** Read the recipe, then add an entry to the right `guides/*.js` file:
1. `source`: run `node --input-type=module -e "import('./guide-model.js').then(g=>import('./<file>-recipes.js').then(m=>console.log(g.sourceHash(Object.values(m).flat().find(r=>r.id==='<id>')))))"`.
2. Write `steps` from the recipe's own lines: each step's `uses` places ingredient rows (`share` fractions that
   sum to 1 across steps, or an `amount` plus a "rest" `words` use), `original` lists the source lines it
   covers, and timers and temperatures must appear in the step text. Add nothing the recipe does not say:
   added help goes in `tip` (shown as "Kitchen note").
3. `npm test`: `tests/guide-data.test.mjs` checks the hash, that every ingredient is placed once, that every
   number is in the source, that timers match their labels and that every source line is covered.

**Photos.** `photo-credits.js` lists each photo: file, what it shows (the alt text), source page,
photographer, site, license, date and `stock` or `generated`. Heroes are `recipe-photos/hero/<recipe-id>.jpg`
(1200×900, ≤140 KB); technique photos are `recipe-photos/technique/<slug>.jpg` (900×675, ≤90 KB) and are
mapped to steps (`STEP_PHOTOS`) and glossary terms (`TERM_PHOTOS`). Sources, in order: free Pexels, Unsplash
(not Unsplash+) and Pixabay photos; Wikimedia Commons public domain, CC0 or CC BY; generated images (Gemini,
then ChatGPT), labelled "AI-generated image" under the photo. Every photo is looked at beside its recipe before
it is accepted and listed in `tests/fixtures/photo-review.json`; a missing photo beats a wrong one, and recipes
without one keep the atlas art or the neutral fallback. Photos are not in the install list: each is saved the
first time it is viewed, and Start cooking preloads the recipe's photos.

**Service worker.** Network first, falling back to the cache when offline, so a deploy reaches the next load.
The cache name is in `sw.js`.

**Checks.** `npm test` for the data and model rules; `tests/acceptance-browser.mjs` runs the sprint's 22
browser checks against a served build or the live site (`PAGES_URL`); see
`docs/2026-12-14_Guided_Recipe_Cards_Sprint_v1.md` §9 and the dated verification record in `docs/`.

## Check-off and meal search (2026-12-16)

Every shopping-list checkbox works the same way, including to-taste items with 0 packages (salt, pepper). Checked rows move to one "In cart" section at the bottom; a row merged from the other store checks with it. Meal Planner cards have a Search button beside Swap Meal: type 2 or more letters of a name and tap a recipe to put it in that slot. Recipes the planner cannot use are listed with the reason. Tests: `tests/checkbox-and-meal-search.test.mjs`.
