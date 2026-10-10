# Family Recipes V4 — 2026-10-09 America/Phoenix

## Scope and classification
1. Software: Family tab, original recipe cards, original-photo memory sections, recipe-scoped grocery checkboxes, persistence, backup compatibility and offline assets.
2. Rule: preserve family recipes as written; no health substitutions, scaling, inferred amounts, catalog entries, pantry updates, retailer-list additions or meal-plan additions.
3. Input: uploaded transcription and eight original JPEG files. Stable controls live separately in family-model.js and family-view.js.
4. AI: none at runtime. One-time photo matching and transcription verification only.
5. Do not build: automatic family ingredient purchases, normal grocery rotation, rewritten recipes, invented family memories or cloud synchronization.

## Content and photos
- Six cards: Pie Crust, Quincy Choco Chip Cookies, Peach Cobbler, Dutch Apple Pie, Best White Bread, Toffee Squares.
- Eight photos: one each for Pie Crust, cookies, Dutch Apple Pie and Toffee Squares; two pages each for Peach Cobbler and Best White Bread.
- Original photo bytes are copied without cropping, recompression or metadata changes. Display-only rotation makes the handwriting upright. Original files can be opened separately.
- Uploaded transcription remains unchanged and retained as the source input. The owner explicitly chose the original-photo Pie Crust line: 3/4 C + 2 T Crisco (14 T). The app applies only that approved transcription correction.
- All other quantities, instructions, optional notes, ambiguous measures and author substitution notes are retained.
- Author substitution notes stay visible in the original recipe and as optional checklist lines; the app makes no ingredient selection.

## Verification
- 38 tests passed, 0 failed: 28 previous checks and 10 family checks.
- Build passed; modules and all eight original photos are included in static output and service-worker assets.
- Source hash validates the original uploaded text; a separate assertion constrains the app to the one approved correction.
- SHA-256 checks validate all eight photo files against the uploaded originals.
- Family checkbox mutations leave every regular-state field unchanged: both shopping lists, catalog, pantry, receipts, templates, budgets, trips, recipes and meals.
- Reload and validated backup restore retain family checkmarks. Old version-2 backups without family state remain valid. No family recipes are inserted into the regular recipe collection or meal selector.
- Invalid recipe IDs, checkbox indices, duplicate checkbox IDs and malformed family backup state reject safely.
- Actual rendered DOM-control tests verify grocery ticks, progress feedback, disclosure preservation and failed-save rollback.
- Browser file preview was blocked because this environment permits only HTTP/HTTPS navigation. No workaround was attempted. Live browser/phone and installed offline behavior are not claimed.
- Self-contained review copy: 2026-10-09_Family_Recipes_Preview_v1.html. It uses a distinct preview storage key, embeds unchanged photos, and starts in Family.

## Release gate
- Continue criterion: zero failing tests by 2026-10-09 America/Phoenix, followed by authorized staging/production browser checks.
- Local gate passed. GitHub writes containing family content/photos and Vercel publishing await owner approval under the owner's standing external/public-action rule.
- Base application release: 5dd48401d56a80084c8941236e0918bc0f270257; repository branch build/grocery-pwa last recorded head 5f37f00244e62e109637e1d452332216677c4d07.
- No new GitHub commit or Vercel deployment was created in this update yet. Production continues to serve V3.
- After approval: save reviewed source/photos to the specified grocery repository; deploy a pinned protected staging commit; walk-check Family, photos, checkbox/reload and regular-list isolation; publish only the approved update to the existing production project, then verify the same controls.
