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
- Local gate passed. The owner approved GitHub saving and Vercel publishing in this conversation at 2026-10-09 18:31 America/Phoenix.
- Base application release: 5dd48401d56a80084c8941236e0918bc0f270257; repository branch build/grocery-pwa last recorded head 5f37f00244e62e109637e1d452332216677c4d07.
- App commit: 678e8f4802177a100529f55b63d10afa42456c7d. Production now serves V4.
- Release complete. Production walk-checks are recorded below.

## Approved production verification
- GitHub repository: pokerbrainupgrade-a11y/personal-grocery-tracker, branch build/grocery-pwa. Main and all Anubis repositories were not modified.
- Saved the reviewed code and eight original photos in app commit 678e8f4802177a100529f55b63d10afa42456c7d; tree d345f0344f69fed0ba2c52cf3240d63e85948d88.
- Staging build dpl_GfhksqzwCv7ahT4hwRVDjYRqcd9x reached READY with the exact app commit. The site presented a Vercel sign-in wall.
- Automatic approval review rejected creation of a temporary staging authentication-bypass link because approval did not specifically authorize granting its new access scope. No such link was created; no protection settings were changed. Staging browser verification remains unperformed.
- Released the explicitly approved commit to production without changing access controls; checked it through the existing app address and current browser session.
- Production deployment dpl_Ef3yTm1dAx7CBiZkc81Ca2mimkN8 reached READY, with no alias error. Static build duration: 8.639 seconds.
- Live address: https://personal-grocery-tracker.vercel.app/ .
- Existing production storage retained Costco 43 and Sprouts 17. After cached V3 assets refreshed, header 04 and Family appeared.
- Family showed 6 of 6 cards with the matching titles. Opened all six memory sections: all eight images reported loaded with nonzero natural width. Peach Cobbler and Best White Bread each displayed both original pages.
- Checked the Pie Crust Crisco row. Feedback showed 1 of 6 checked, saved for this recipe only. Reloaded and reopened Family and Recipe groceries: the tick remained checked, and both store counts stayed 43/17.
- Reopened Meals: the regular collection still showed 12 of 12 recipes. Family recipes were absent from its meal-plan options.
- Opened Original recipe for Pie Crust: the approved photo-verified Crisco measure displayed with unchanged water, milk, flour, salt, optional sugar and original directions.
- Screenshot visually confirmed upright original photo and Family section. Evidence: 2026-10-09_Family_Recipes_Release_v1.jpg.
- No application-origin console errors were observed during the production walk.
- Browser interactions use this agent's isolated device storage; other devices' checklists and shopping data remain local.
- Production control passed under load: checkmark + persisted reload + unchanged regular-list counts. Actual phone install/offline behavior is not asserted.
