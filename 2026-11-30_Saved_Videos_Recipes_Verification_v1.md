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

## Codex P2 fixes (November 30, 2026)

Scope: the two P2 findings from the Codex review of `a379ae1..a247966`. Started from `a247966`. Not pushed, not deployed.

| # | Commit | Change |
|---|---|---|
| 6 | `66f6879d2fed4e543310ec145c08627b295b3818` | `planner-engine.js`: `eligibleRecipes()` skips recipes whose `recipeCategory` is Pet, Baby food or Remedy, or whose `style` is Home remedy. Test added to `tests/saved-videos.test.mjs` |
| 7 | The commit that contains this section (`git log -1 -- 2026-11-30_Saved_Videos_Recipes_Verification_v1.md`) | `recipe-model.js`: `'fl oz':['volume',6]` (1 fl oz = 6 tsp = 1/8 cup). `facebook-recipes.js`: 11 cocktail rows `oz` → `fl oz`, plus the 11 matching `originalIngredients` lines. Two tests. This section |

Findings fixed (Codex, verbatim):

- [P2] Exclude pet recipes from automatic household meal planning: when the planner's meal type is `all`, `eligibleRecipes()` includes both dog-treat recipes as regular household meals. Repro: seeded state, mealType='all', week 2026-11-30, seed '11' schedules Frozen Watermelon Dog Treats.
- [P2] Preserve fluid-volume units for cocktail ingredients: cocktail liquids use `oz`, which both quantity engines treat as weight (vodka 2 oz -> 56.699 g, can't convert to ml). Heavy cream stays separated from cup-based requirements.

What changed and why:

1. The 7 recipes that are not household meals are 2 Pet, 1 Baby food, 3 Remedy, and Onion, Celery & Garlic Broth, which is filed as `recipeCategory: "Soup"` with `style: "Home remedy"`. Because the data is frozen, the rule also matches `style === "Home remedy"`. Across all 116 recipes plus the Family cards, it excludes exactly those 7 IDs. They still show in the Saved Videos gallery and can still be added to a Costco or Sprouts list by hand. The planner's "Review an eligible recipe" picker also no longer lists them, because it uses `eligibleRecipes()`.
2. The planner engine already had `'fl oz':['volume',29.5735295625]` (`planner-engine.js:37`, base unit ml) and needed no change. The new test covers it, and it fails when that entry is removed.
3. Recipe data: since `a379ae1`, the only change to `facebook-recipes.js` is these 22 unit substitutions (66 bytes, `oz` → `fl oz`). New sha256 `56f56ac8e246cba7d6e9e6f96e44e0a3343a3aa445cd8f5f216c7b9923961757`. The only weight-ounce row left is Mascarpone 8 oz (Basque Burnt Cheesecake), unchanged.

| # | Check | Result | Evidence |
|---|---|---|---|
| 9 | Codex repro before the fix | FAIL as reported | seed `'11'` → `fb-20261130-watermelon-dog-treats` in meal 1; 5 of seeds `'0'`–`'19'` scheduled one of the 7 |
| 10 | Planner test (Codex case, seeds `'0'`–`'19'`, meal types all/Dinner/Breakfast) | PASS | Failed before the fix: `eligibleRecipes()` returned all 7 IDs |
| 11 | Fluid-ounce data test | PASS | Failed before the data edit |
| 12 | Fluid-ounce engine test: 2 fl oz vodka = 59.147 ml; 3 fl oz + 1 cup heavy cream = `1.375 cup` (recipe engine) and one 11 fl oz volume line, no "quantities stay separate" warning (planner) | PASS | With the data fixed but no recipe-engine unit: `1 cup + 3 fl oz` (mixed measures). With `'fl oz'` removed from the planner table: fails at `vodka ml` |
| 13 | `npm test` | PASS | `ℹ tests 69 · ℹ pass 69 · ℹ fail 0 · ℹ skipped 0` (baseline 66/66) |
| 14 | `npm run build` | PASS | `Static build ready in dist/`; `dist/` copies of `facebook-recipes.js`, `recipe-model.js`, `planner-engine.js` are byte-identical to source |

Not verified here: no browser run for these two fixes (no layout change; the dialog now shows "2 fl oz" text). Production waits for the owner-approved deploy.

### Codex review of the fixes

`codex review --base a247966` (commits `66f6879`, `5802b71`), verbatim:

> The household-meal exclusions and fluid-ounce corrections are consistent with the existing planner and quantity calculations. All 69 tests pass, and no actionable regressions were identified.

No P0/P1/P2 findings.

### Browser check of the fixes

This run replaces the "no browser run" note above. Build of `5802b71` (`npm run build`), served with `python3 -m http.server 8787 --bind 127.0.0.1 --directory dist`. Headless Chromium, Playwright 1.63.0, 390px, fresh device, service worker ready before checks. 0 page errors. Script and report: `local-playwright-results/codex-p2/codex-p2-browser.mjs` and `report.json` (local, not in Git: this commit is docs only).

| # | Check | Result | Evidence |
|---|---|---|---|
| 15 | Saved Videos shows 84 | PASS | `84 of 116 recipes · showing 1–12`; 84 cards counted across pages |
| 16 | Cannoli Espresso Martini shows "2 fl oz" for vodka | PASS | Ingredient rows: `2 fl oz — Espresso`, `2 fl oz — Vodka`, `1 fl oz — Coffee liqueur`, `2 tsp — Mascarpone`, `amount not specified — Ricotta`, `1 tsp — Powdered sugar`, `3 fl oz — Heavy cream`, `0.25 tsp — Vanilla extract`, `amount not specified — Cannoli shell for garnish`; original line `2 fl oz Vodka` shown. Screenshot `local-playwright-results/codex-p2/martini-dialog-390.png`: no clipped or overlapping text |
| 17 | This week's plan, meal type "All recipe types", never schedules a dog treat, the baby food bowl or a home remedy | PASS | Set through the planner settings form (`mealType: all` saved). Generate Week, then Regenerate Week 24 times (app's own random seeds), all for week `2026-11-30`: 67 distinct recipes scheduled, none of the 7. The "Review an eligible recipe" picker lists 109 recipes, none of the 7. Screenshot `local-playwright-results/codex-p2/planner-week-390.png` |
| 18 | The same script fails on the pre-fix build (`a247966`, built separately) | FAIL as expected | Vodka row `2 oz — Vodka`. Planner: picker listed 116 including all 7; 5 of 25 generations scheduled one (Onion Honey Citrus Syrup twice, Frozen Watermelon Dog Treats, Onion Honey Tea, 4-Ingredient Dog Treats) |

README "Saved Videos (V8)" now records the 11 `oz` → `fl oz` cocktail rows as the one exception to frozen recipe data.
