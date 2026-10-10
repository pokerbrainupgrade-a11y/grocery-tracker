# Verification — Grocery Tracker v2 — 2026-10-09 America/Phoenix

## Application revision
- App commit: e60a045cc8c609a5ca133f48004223eb4eabfc01
- Branch: build/grocery-pwa
- Vercel staging deployment: dpl_Euv9n4YwZG4hLSGawAAm8dPTr2B6
- Preview: https://personal-grocery-tracker-c2la0s9vt-anubis-quant.vercel.app/
- Vercel account: Anubis Quant (anubis-quant); project: personal-grocery-tracker.
- Production remains the earlier application. This revision has not replaced the production alias.
- Automatic Git deployments remain disabled.

## Automated verification
- 17 Node tests passed, 0 failed.
- Static build successful; 10 application assets.
- Covered: v1 migration preserving checks and quantities; validated once-only local receipt merge; duplicate prevention; unit-based arithmetic; historical variants; templates; pantry/trip recording; recipe ingredients and stock exclusions; complete storage roundtrip; invalid backup/quota rejection; local snapshot content.
- The private import reconciled all five receipts and their item subtotals. Importing twice adds no duplicate products.
- Receipt purchase history is excluded from repository and hosted assets. Import is performed locally from a separate user download.

## Browser verification
- Imported the private file through the staging app's file picker. Initial result: 37 Costco items and 17 Sprouts items, including the original seven Costco seeds; five receipt history records.
- Marked an imported item purchased and changed its amount. After reload, its quantity, purchased status and cost arithmetic persisted.
- Added the item to Pantry as Have. After reload and reopening Pantry, the saved amount and Have status persisted.
- Saved a synthetic recipe, scheduled it in the meal calendar and added planned ingredients. A Have pantry ingredient was skipped; only the missing ingredient increased the shopping count.
- Desktop viewport had no horizontal overflow: document width 1348 px, viewport width 1363 px.
- Observed console messages were extension metadata errors, not an application failure.
- Captured a screenshot of the staging UI with list totals and imported counts.

## Device checks still required
- CSS includes mobile layouts and touch controls, but actual phone rendering, installed mode, voice recognition, camera barcode recognition and offline launch have not been verified in this environment.
- Sharing sends a snapshot; it does not provide collaborative synchronization.
- Historical receipt prices are estimates, not current prices. Pantry stock requires explicit user confirmation.
- Preview and production use separate device storage because they are separate origins. Import the private file again at the production origin when the release is approved.
