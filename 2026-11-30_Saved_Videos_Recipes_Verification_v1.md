# Saved Videos recipes (V8) verification

Date: November 30, 2026, America/Phoenix. Branch: `v7-meal-planner`. Node v24.18.0.
Scope: wire 84 Facebook saved-video recipes (`facebook-recipes.js`, collection "Saved Videos") into Meals. Not pushed, not deployed; production needs owner approval (README → Deployment).

## Commits

| # | Commit | Change |
|---|---|---|
| 1 | `a379ae1da5c2db6bcb6d234eca8f13056fc537ab` | Move `facebook-recipes.js` to the repo root (sha256 `cb67cf61f978ee58684c1a0e416820a7e9ecef160cc6b5f9150b2a7df1b489f8`, unchanged); manifest kept in `import/` |
| 2 | `5511c57bab9b4be490536a70138e1da5ab320abd` | `model.js`: import `FACEBOOK_RECIPES`, add to `ensureStarterRecipes()` |
| 2b | `f43d879e3610cef1b859e890d6eb41eca9ac2228` | `app.js`: call `ensureStarterRecipes(state)` at startup (see "Change beyond the brief") |
| 3 | `2ce80204bdbf0a182dfab41103e8c5494590a23d` | `index.html`: `<option>Saved Videos</option>` after AIP Meals |
| 4 | `dfc00788e2951c31c935f63ea630d34a1ca7714e` | `build.mjs` + `sw.js`: ship `facebook-recipes.js`; cache `grocery-v7-meal-planner-navigation-fix` → `grocery-v8-saved-videos` |
| 5 | `ad99d3f7d4035406e1d6a4118480e8a985551a79` | Tests and README counts (32 → 116), new `tests/saved-videos.test.mjs`, README "Saved Videos (V8)" |

This report and `tests/saved-videos-browser.mjs` are in the commit that follows `ad99d3f`; see `git log -1 -- 2026-11-30_Saved_Videos_Recipes_Verification_v1.md`.

Recipe data: `git diff a379ae1 HEAD -- facebook-recipes.js` is empty. No recipe content was edited.

## Change beyond the brief

The brief expected existing devices to pick up new recipes on their next load. In the current app they would not: `local-storage.js` restores the saved IndexedDB snapshot, and nothing on that path called `ensureStarterRecipes()`. Only `model.load()` did, and the app does not use it. Commit 2b adds one call at startup in `app.js:26`. It covers both the saved-snapshot path and the legacy-migration path, because `confirmMigration(state)` commits the same in-memory state. Matching is by ID or name, so edits are kept and nothing duplicates. Test-first: the new upgrade test in `tests/saved-videos.test.mjs` failed before the change (`actual: 32, expected: 116`) and passes after.

## Checks

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | `npm test` | PASS | `ℹ tests 66 · ℹ pass 66 · ℹ fail 0 · ℹ skipped 0` (baseline before changes: 62/62) |
| 2 | `npm run build`; dist contains the data file | PASS | `Static build ready in dist/`; `dist/facebook-recipes.js` 118,340 bytes, sha256 `cb67cf61…b489f8` (identical to source); `dist/sw.js` lists it |
| 3 | Fresh device: 116 recipes over 10 pages; Saved Videos 84 | PASS | Browser: `116 of 116 recipes`, page sizes 12×9 then 8, `Page 1 of 10`; Saved Videos `84 of 116` (7 pages × 12); Healthy 10; AIP 10; Family 6 cards unchanged |
| 4 | Basque Burnt Cheesecake: full ingredients and steps; 8 servings; Add to Costco twice | PASS | All 8 original ingredient lines and all 9 note/step lines present in the dialog; Costco 7 → 15 rows after the first add, 15 after the second, no duplicate names, identical amounts. Screenshot `local-playwright-results/saved-videos/basque-dialog-390.png` |
| 5 | Cheesy Chicken Patties: unstated amounts | PASS | 10/10 ingredient rows read "amount not specified — …"; Add to Sprouts 0 → 10 rows, second add stays 10; status "Ingredients saved to Sprouts." Screenshot `local-playwright-results/saved-videos/patties-dialog-390.png` |
| 6 | Existing-device upgrade | PASS | IndexedDB snapshot with only the 32 original recipes and a renamed/edited chili ("Our custom chili", notes "Owner edit: no beans") → reload: 116 recipes, 116 unique IDs and names, chili edit kept; a second reload stays at 116. Also covered by the Node test (upgrade through the real `app.js` startup) |
| 7 | Backup export → import | PASS | Exported `local-playwright-results/saved-videos/backup-export.json` passes `migrate()`/`validate()` with 116 recipes; importing it through Import backup shows "Backup restored on this device." and keeps 116 unique recipes |
| 8 | Widths 375px and 430px (plus 1440px) | PASS, with a cosmetic note | No horizontal page overflow at 375/430/1440 (0px); recipe dialog fits (349/349, 404/404, 758/758). Screenshots `local-playwright-results/saved-videos/saved-videos-grid-{375,430,1440}.png`, `basque-dialog-{375,430,1440}.png`. Cosmetic: see Observed issues 1 |

Browser run: `tests/saved-videos-browser.mjs` against `python3 -m http.server 8787 --bind 127.0.0.1 --directory dist`, headless Chromium (Playwright 1.63.0), 0 page errors, report at `local-playwright-results/saved-videos/report.json` (result `PASS`). To rerun: build, serve `dist/` on port 8787, then `PLAYWRIGHT_MODULE=<path to playwright/index.mjs> node tests/saved-videos-browser.mjs`. The first run stopped at the export step because the script clicked the Export button inside the collapsed backup section. The script now opens that section first; the app was unchanged between the runs.

New Node tests were each shown to fail against a deliberately broken copy: seed list without `FACEBOOK_RECIPES` (seeding and upgrade tests fail), `sw.js` without the file (offline test fails), "taste" parsed as amount 1 (unstated-amount test fails).

## Observed issues (not changed; outside this scope)

1. The neutral photo fallback reads "Your own creation" on cards and "Your own recipe." in the dialog. That wording was written for custom recipes and is inaccurate for the 84 Saved Videos. At 430px the "Your own creation" label is clipped at the card's right edge and sits under the open-arrow badge. At 375px it wraps to two lines next to the badge.
2. `facebook-recipes.js` has file mode 600 (owner-only), inherited from `import/`, and `dist/` copies keep it. Local serving works. Git stores it as a normal 644 file, so a Vercel build from Git is unaffected.
3. Not verified here: a physical-phone install, a real offline reload of the new cache, and production. These wait for the owner-approved deploy.
