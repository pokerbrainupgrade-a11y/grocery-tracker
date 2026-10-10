# Personal Grocery Tracker

A mobile-first, installable local-first PWA for Costco and Sprouts. Plain HTML/CSS/JavaScript with no runtime packages, backend, API keys, database or subscription. Green is the sole accent: active store, progress and primary actions. No animations.

## Run

Node.js 20+: `npm test`, then `npm run build`. Build output is `dist/`. Serve with a static HTTP server; install/offline support requires HTTPS or localhost. Application files are copied, not bundled.

## Features

- Shopping: grouped lists, checkboxes, editable amounts/units/prices/notes, favorites, priorities, product reference photos, barcode field, safe deletion, search, filters, tile/list display, shop mode, aisle order, reusable lists and multiline paste.
- Buy again: prior items, receipt-backed suggestions, repeat-purchase filter, historical prices, receipt details, completed trips, one-tap re-add.
- Budget: optional per-store budgets; estimated list and picked-up totals; missing-price count. Decimal amounts × unit prices, rounded per line to cents. Taxes/fees excluded. Old discounts are never assumed current.
- Pantry: manual Have/Low/Out and optional expiry; Finish trip archives selected items and adds them to Pantry. Historical receipts do not populate Pantry automatically.
- Meals: saved recipes with links, pasted ingredients and instructions, date-based meal plan, add missing ingredients. Have items are skipped. Matching names deduplicate without guessing how to sum differing quantities.
- Share: native device share or text copy, both snapshots; no real-time sync. This app does not send lists by itself.
- Voice: browser speech with explicit user prompt where supported; keyboard dictation fallback. Barcode photo detection: browser capability only, otherwise manual code; no online product lookup.
- Storage: device-local state, validated backups, once-only v1 migration and receipt merge. Original localStorage key is retained. Errors preserve original data and stop editing.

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
5. Save a recipe, plan a date, add ingredients. Confirm stock exclusions and deduplication.
6. Finish a test trip; confirm history and Pantry. Export/import backup and verify all sections.
7. Check 320/375/390/430px widths, install on phone, open online then reopen offline.
8. Write findings and exact deployment commit to the verification report. Claim no check without evidence.

Gate: 0 failed tests, 5/5 receipt subtotals reconciled, actual browser persistence, mobile/installed limitations named. Date: October 9, 2026 America/Phoenix.
