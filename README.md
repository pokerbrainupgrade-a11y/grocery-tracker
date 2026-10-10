# Personal Grocery Tracker

A mobile-first, installable local-first PWA for Costco and Sprouts. Plain HTML/CSS/JavaScript with no runtime packages, backend, API keys, database or subscription. Green anchors actions and the selected section; Costco buttons use cranberry. Twelve labeled category colors and local SVG icons identify food types. Georgia headings pair with native system text. Five accessible tabs support touch and keyboard navigation. Controls have no motion.

## Run

Node.js 20+: `npm test`, then `npm run build`. Build output is `dist/`. Serve with a static HTTP server; install/offline support requires HTTPS or localhost. Application files are copied, not bundled.

## Features

- Shopping: grouped lists, checkboxes, editable amounts/units/prices/notes, favorites, priorities, product reference photos, barcode field, safe deletion, search, filters, tile/list display, shop mode, aisle order, reusable lists and multiline paste.
- Buy again: prior items, receipt-backed suggestions, repeat-purchase filter, historical prices, receipt details, completed trips, one-tap re-add.
- Budget: optional per-store budgets; estimated list and picked-up totals; missing-price count. Decimal amounts × unit prices, rounded per line to cents. Taxes/fees excluded. Old discounts are never assumed current.
- Pantry: manual Have/Low/Out and optional expiry; Finish trip archives selected items and adds them to Pantry. Historical receipts do not populate Pantry automatically.
- Meals: twelve starter recipes seeded once, searchable/filterable collection, structured ingredient editor, 1×/2×/3× batches, separate Add to Costco / Add to Sprouts buttons on every regular recipe, and separate store buttons for planned meals. Direct additions keep the selected store unchanged; the chosen batch stays selected while adding to either store. A meal calendar is included. The chili base is editable. Repeat cookie/filling ingredients combine with compatible unit conversion. Have pantry items and cooking water are skipped. Existing shopping quantities are preserved; different names/brands remain separate. Meal plans use one base batch per scheduled entry and do not sum across separate recipes.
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

Vercel team: `anubis-quant`, team `team_MD3rVmgpCoRByiQDPhrgxN6q`.
Project: `personal-grocery-tracker`, `prj_icxdGj9FdUOXzBeriL37AtKR6s6x`.
Build: `npm run build`; output: `dist`; framework Other; no install or env vars.
Git automatic deployments are disabled. This revision must be verified and owner-approved before public release. Do not modify project authentication without exact approval. No Anubis repository work.

Cache name is versioned in `sw.js`; increment on app revisions. Installation caches the whole app, then activates the new version. An already open older app may need another reload to show the update.

## Walk test

A no-memory agent should orient from this file, run tests/build, read the audit, then:
1. Confirm seven original Costco seed items on a fresh device. Import a valid local receipt JSON and verify product counts; old device keeps existing items and receives missing imported products once.
2. Edit amount and unit price; check item; reload. Confirm persistence and correct totals.
3. Favorite an item, browse Buy again, re-add twice. Confirm no duplicate and favorite remembered.
4. Mark item At home; set Low; restock. Confirm both views and persistence.
5. In Meals confirm 12 starter recipes. While Costco is selected, tap Add to Sprouts on Chicken Thigh Lettuce Wraps twice, and confirm duplicate-safe needed items. Mark a matching ingredient Have and confirm it skips. Check pumpkin totals (butter 6 tbsp equivalent, maple 1/3 cup + 2 tbsp, vanilla 1.5 tsp). Edit chili and reload; confirm the edit persists without a duplicate seed. Schedule a saved recipe and confirm its ID survives editing.
6. In Family confirm six cards and eight original photos (Peach Cobbler and Best White Bread each have two). Check a family grocery row, reload, and confirm its tick persists. Regular lists, catalog, pantry and meal dropdown must stay unchanged. Verify the original photos can open separately.
7. Finish a test trip; confirm history and Pantry. Export/import backup and verify all sections.
8. Check 320/375/390/430px widths, keyboard arrows/Home/End on the tabs, visible focus, both store buttons at 2× batch, install on phone, open online then reopen offline.
9. Write findings and exact deployment commit to the verification report. Claim no check without evidence.

Gate: 0 failed tests, 5/5 receipt subtotals reconciled, actual browser persistence, mobile/installed limitations named. Date: October 9, 2026 America/Phoenix.

## Healthy Meals and AIP Meals (V6)

Meals includes the twelve existing recipes, ten owner-supplied Healthy Meals recipes and ten owner-supplied AIP Meals recipes. Use the Collection and Protein filters together; AIP has no separate navigation tab. Family remains separate. Cards retain original ingredient wording and numbered instructions alongside scaled shopping measures. AIP cards carry “Core AIP Elimination,” the original full cooking-time text and the packaged-product label checks.

Choose 1–100 whole servings per card. Unspecified amounts remain unspecified. Select several cards to preview their combined requirements, or add cards individually. Costco and Sprouts are independent. Requirements from different recipes accumulate; repeat additions of the same recipe replace its previous serving contribution. Each calendar entry has its own contribution, so scheduling the same recipe twice counts both meals. Compatible units combine. Different measures remain explicit, and different product names/sourcing requirements stay separate. Manual or priced shopping amounts are preserved with a visible “Recipes need” note and in shared list text. Delete a grocery row to clear its recipe contributions when starting a new plan. Pantry Have items and cooking water retain their existing skip behavior.

New modules are static data and native JavaScript; no new service, dependency or paid feature. The existing local-storage key and backup format remain compatible. The service worker includes the new modules for offline use.
