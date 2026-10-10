# Grocery Tracker v2 — feature benchmark

Five established grocery-list apps were selected as a practical benchmark: AnyList, Bring!, OurGroceries, Listonic, and Out of Milk. There is no independently verified universal market-share ranking here. Five features per app were selected for usefulness to this personal tracker, rather than copying every commercial feature.

| App | Five selected features | Tracker implementation |
| --- | --- | --- |
| AnyList | Autocomplete; favorites; recipe ingredients to lists; meal calendar; store categories | Receipt-backed suggestions; stars/Buy again; recipe paste and missing-ingredient add; dated meal planner; per-store aisle order |
| Bring! | Searchable catalog; item photos/details; urgency labels; tiles/list display; aisle sorting | Buy again search; local compressed reference photos and notes; priority flag; tile/list toggle; move-section controls |
| OurGroceries | Multiple store lists; previously entered item suggestions; saved recipes; list sharing; import/export | Costco/Sprouts; remembered catalog; local recipes; native share/copy snapshots; validated backup import/export |
| Listonic | Prices and totals; frequent purchase suggestions; voice entry; quantities/units/notes; remembered categorization | Historical prices × numeric amounts; repeat-purchase filter; browser speech or keyboard dictation; editable amount/unit/notes; corrected categories remembered |
| Out of Milk | Pantry inventory; barcode entry; shopping history; shared lists; item details/quantities | Have/Low/Out + optional expiry; barcode photo recognition where supported or manual code; imported receipts + completed trips; share snapshots; detailed edit dialog |

These are 25 feature slots; overlapping capabilities share one implementation. Snapshot sharing does not reproduce live multi-user synchronization. That remains outside the original local-only constraint. Voice and barcode recognition are capability-dependent and have honest manual fallbacks. No online product database, automatic recipe scraper, native Siri/Alexa integration, cloud account, ad feed, or paid AI service was introduced.

## Primary sources checked October 9, 2026

- AnyList: https://www.anylist.com/features
- Bring!: https://www.getbring.com/en/features
- OurGroceries: https://www.ourgroceries.com/faq
- Listonic: https://listonic.com/features/prices-notes-photos and https://listonic.com/features/products-by-categories
- Out of Milk: https://outofmilk.com/ and https://outofmilk.com/ideas/how-to-grocery-shop-with-a-barcode-scanner/

## Control classification

1. Software: receipt merge/migration, grouping, favorites, searches, price arithmetic, local pantry, recipe parsing, calendar, snapshots, photos, capability checks, cache, backups.
2. Rules: never infer current stock from old receipts; amounts are separate from unit prices; unknown prices remain unknown; receipt totals and item subtotals stay separate; corrections remembered; imported names requiring review stay flagged.
3. AI: receipt-label interpretation was a one-time build input. Runtime AI is unnecessary.
4. Don't build: live cloud sync, retailer purchase flows, paid subscriptions, server OCR, automatic health recommendations.

## Continue gate — October 9, 2026 (America/Phoenix)

0 failed automated tests; 5/5 receipt subtotals reconciled; 1 browser migration/persistence walk verified; record rendered viewport evidence and installation/offline limitations. Public release requires owner approval for this revision. No automatic Git deployments. No unrelated repository changes.
