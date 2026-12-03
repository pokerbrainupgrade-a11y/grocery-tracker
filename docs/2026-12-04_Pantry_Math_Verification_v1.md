# Pantry Math — Verification v1

Date: 2026-12-03 (America/Phoenix). Brief: `docs/2026-12-03_Pantry_Math_Sprint_v1.md`. Branch `pantry-math`,
base `e61d268` (local main; origin/main was `16c7b91`, two docs/ignore commits behind).
Head at the time of this record: `b61f591`. Deploy result: see the final section (added after the push).

## Result

| Item | Value |
|---|---|
| Tests | baseline `npm test` 74/74 → final 112/112, 0 failed |
| New test files | `tests/backup-fixture.test.mjs` (3), `tests/units.test.mjs` (4), `tests/partial-amounts.test.mjs` (3), `tests/package-sizes.test.mjs` (3), `tests/matching.test.mjs` (6), `tests/recipe-stock.test.mjs` (10), `tests/review-fixes.test.mjs` (9); fixture `tests/fixtures/backup-2026-12-03-main.json` + generator `tests/fixtures/make-backup-fixture.mjs`; browser walk `tests/pantry-math-browser.mjs` |
| Tests changed | `tests/recipes.test.mjs` and `tests/ui.test.mjs`: the two assertions encoding the old "a Have row skips the ingredient" rule, superseded by the owner-approved rule change (contract §6.5); `tests/saved-videos.test.mjs`: `'1.375 cup'` → `'1⅜ cup'` (fraction display rule, §6.2); `tests/units.test.mjs` (own, Stage 1): `1 dozen eggs` stores 12 each; cache name `grocery-v8-github-pages` → `grocery-v9-pantry-math` in `tests/recipes.test.mjs` and `tests/pages-browser.mjs` |
| Backup check | the frozen main-shape fixture imports and validates; export → import keeps package sizes, counts-as / don't-match links, partial amounts and recipe stock notes (`tests/backup-fixture.test.mjs`) |
| Service worker | `grocery-v9-pantry-math`, 42 assets (`units.js`, `match-rules.js` added); offline reload verified in the walk |
| Walk scenarios | 6/6 PASS in headless Chromium against the built app (details below) |
| Layout | no horizontal overflow at 390 and 1440 on Shopping and Pantry; screenshots reviewed, no overlapping, clipped or missing text |
| Codex review | 4 passes: pass 1 P1 1 + P2 4 (all fixed, `79d65f2`); pass 2 P2 4 (fixed, `488557e`); pass 3 P2 2 (fixed, `b61f591`); pass 4 P2 1 (noted, not changed — see below). 0 open P0/P1 |
| Class | software + rule. No AI, no fuzzy matching, no new runtime package, no server, no Vercel |

## Stages and commits

| Stage | Commit | What |
|---|---|---|
| 0 | `113e2c8`, `3941c71` | Brief added to `docs/`; backup fixture of today's state shape + guard test (proved to fail against a validator demanding a new field) |
| 1 | `dc1ac79` Unify unit tables | `units.js` single source; planner-engine, recipe-model, inventory-model import it; dozen (12 each), jar, box, carton, tub, loaf, bunch, head, clove, piece, slice, stick + plurals |
| 2 | `f3227d8` Partial pantry amounts | parser (1/2, 1 1/2, half, quarter, three quarter, 1½, dozens → each); stepper + ¼ ½ ¾ chips, +12; fractions wherever read |
| 3 | `2a840e7` Per-product package sizes | `planner.products[].packages`, validated, in backups; `convert(amount, from, to, packages)`; Pantry form field; row display |
| 4 | `86fe1c1` Rule-based product matching | `match-rules.js` + `matchPantry` (exact · alias/counts-as · core name · don't-match block); once-only allocation in planner and meal preparation; Pantry controls; contract §6 |
| 5 | `da7b4f3` Recipe buttons subtract pantry stock | buy = max(0, need − have) across both lists; covered lines kept at zero under "Covered by your pantry"; flags; notes; result message; recalc on every save |
| 6 | `4478ae8` | cache v9, round-trip test, browser walk script, README |
| review | `79d65f2`, `488557e`, `b61f591` | Codex findings fixed, each pinned by a test that fails on the previous commit |

Every stage ended with `npm test` green: 80, 83, 86, 92, 102, 103 tests; after the review fixes 108, 110, 112.
Each new test was run against a deliberately broken version first (dozen factor 1 / lb 15; `half` = .4 and no fraction
glyphs; package factor dropped; `salted` and `thigh` added to the strip list; subtraction disabled; and the pre-fix
source for every review test) and failed, then passed.

## Walk scenarios (browser, built app served at `http://127.0.0.1:8791/grocery-tracker/`, fresh profile, test recipes tagged `test:true` in their notes, cleared at the end)

Run: `PLAYWRIGHT_MODULE=<playwright 1.63.0>/index.mjs PAGES_URL=http://127.0.0.1:8791/grocery-tracker/ node tests/pantry-math-browser.mjs`
(Chromium 153, 390×844 then 1440×1000). Report: `local-playwright-results/pantry-math/report.json` (local, not in Git). 0 page errors, 0 console errors.

| # | Scenario | Result | Seen |
|---|---|---|---|
| 1 | Pantry ½ lb grass-fed ground beef (typed `1/2`); recipe needs 2 lb lean ground beef | PASS | Sprouts list: **Lean ground beef 1½ lb** · note "Recipe needs 2 lb · You have ½ lb (Grass-fed ground beef) · Buying 1½ lb" · status "Sprouts: 1 added; 1 reduced by pantry stock; 0 fully covered by pantry (not added); 0 flagged (can't compare units); 0 existing lines updated." |
| 2 | Pantry 18 eggs entered as `1.5 dozen eggs` in the batch box; recipe needs 6 eggs | PASS | batch review row read 18 each; Costco list has no Eggs line; "Covered by your pantry · 1: Eggs · Recipe needs 6 each · You have 6 each (eggs)"; status "0 added; 0 reduced; 1 fully covered by pantry (not added)" |
| 3 | Pantry ½ bag rice (½ chip), package size 1 bag = 25 lb; recipe needs 2 lb rice | PASS | chip wrote "½"; row shows "½ bag · Package size: 1 bag = 25 lb"; Costco list has no Rice line; covered section "Recipe needs 2 lb · You have 2 lb (Rice)" |
| 4 | Pantry 1 bag spinach, no size; recipe needs 2 cup spinach | PASS | Sprouts list: Spinach 2 cup, red flag "Can't compare: you have 1 bag (Spinach), recipe needs 2 cup. Set a package size."; status "1 added … 1 flagged" |
| 5 | Pantry unsalted butter 1 lb; recipe needs salted butter 4 oz | PASS | Sprouts list: Salted butter 4 oz, nothing counted (`have: "0"`); status "1 added; 0 reduced; 0 fully covered" |
| 6 | Two recipes each need 1 lb ground beef, pantry 1 lb (fresh profile) | PASS | after both: one line **Ground beef 1 lb** (need 2 lb, have 1 lb), not 2; re-tapping the first recipe leaves 1 lb; statuses "1 fully covered" then "0 added; 1 reduced … 1 existing lines updated" |
| + | Offline | PASS | cache `grocery-v9-pantry-math` is the only `grocery-*` cache, 42 assets; offline reload keeps the saved state |

Screenshots (local): `pantry-form-390.png`, `shopping-sprouts-390.png`, `shopping-costco-covered-390.png`, `shopping-sprouts-1440.png`, `pantry-form-1440.png`.

## Contract changes

`docs/inventory-contract.md`: stray `y` before the title removed; rows "Product identity" and "Units" marked
superseded / amended; new dated section **6. Rule changes 2026-12-03 (owner-approved)** covering stages 1–5
(one unit system, partial amounts, package sizes, the four-rule matcher, buy = max(0, need − have), covered lines kept
at zero, stock counted once, flags). README and the in-app "How recipe ingredients are added" help updated to match.

Two decisions made during the build, both written into §6.5:
- A fully covered recipe line is **zeroed and kept** under "Covered by your pantry", not deleted. Deleting it lost the
  demand, so adding a second recipe one tap later let the same pound cover both (walk scenario 6 failed that way first).
- Stock is allocated Costco list first, then Sprouts, each in the order lines were added, so a line Q already saw
  covered keeps its stock when a newer recipe arrives (name order reshuffled it).

## Codex review, verbatim (codex-cli 0.162.1, read-only)

### Pass 1 — `codex review --base e61d268` at `4478ae8`
All 103 automated tests passed, but targeted checks reproduced double pantry deductions, overwritten manual quantities, a pantry-edit exception, and stale coverage after reopening. Covered-item editing also conflicts with the existing form's minimum quantity.

Full review comments:

- [P1] Prevent the planner from subtracting pantry stock twice — /Users/quincypbu/Personal-Apps/grocery-tracker/recipe-model.js:113-114
  When a weekly plan is linked, these reduced recipe quantities are subsequently read by `collectNeeds()` as manual requirements, and `estimate()` subtracts the same pantry stock again. With 1 lb Rice owned and a recipe requiring 2 lb, the recipe line correctly becomes 1 lb, but the planner reports “1 manual − 1 owned = 0 lb to buy” and disables the purchase. Pass gross recipe requirements into the combined calculation, or explicitly prevent a second deduction from already-net quantities.

- [P2] Keep packageFields accessible to the pantry edit handler — /Users/quincypbu/Personal-Apps/grocery-tracker/inventory-view.js:15-15
  Clicking “Edit quantity”, “Recount”, or “New product” throws `ReferenceError: packageFields is not defined`: `edit()` belongs to `mountInventory()`, but `packageFields()` is declared inside `render()`. The handler stops before updating package fields, fraction controls, scrolling, and focus. Existing package sizes therefore do not populate when editing a product. Move the helper into an accessible scope or bind the edit handler within `render()`.

- [P2] Determine quantity ownership before replacing recipeRequired — /Users/quincypbu/Personal-Apps/grocery-tracker/recipe-model.js:142-145
  For an existing unpriced manual line whose quantity equals the newly added recipe requirement, this assignment makes `ownsRecipeAmount()` incorrectly identify the manual quantity as recipe-controlled. A manually entered 2 lb Rice line becomes 1 lb after adding a recipe needing 2 lb with 1 lb in Pantry. Compute ownership before updating provenance and retain it during recalculation, preserving manual quantities as required by [the inventory contract](docs/inventory-contract.md#d-manual-grocery-entries-are-preserved).

- [P2] Refresh stored recipe coverage when the app opens — /Users/quincypbu/Personal-Apps/grocery-tracker/app.js:30-30
  The new recalculation runs only through `change()`, not when saved state loads. If pantry stock expires while the app is closed, reopening still hides its zero-quantity recipe lines under “Covered by your pantry”; shopping and sharing remain incorrect until another action saves state. Loading a previously covered Rice line with expired stock reproduced this stale coverage. Recalculate against today's date during initialization and backup restoration before displaying the list.

- [P2] Allow covered-item details to save without increasing quantity — /Users/quincypbu/Personal-Apps/grocery-tracker/app.js:44-44
  The new covered-item Details button opens `edit-dialog` with an amount of zero, but `edit-amount` still has `min=".01"`. Browser validation consequently blocks “Save changes” even when the user only edits notes, category, or priority. Support zero for covered recipe items, or separate their calculated amount from editable details, so saving unrelated fields does not require inventing a purchase quantity.

### Pass 2 — `codex review --base 4478ae8` at `79d65f2`
All 108 tests passed, but targeted reproductions exposed dropped requirements, overwritten shopping purchases, lost package conversions, and legacy quantities that no longer recalculate.

Full review comments:

- [P2] Preserve unspecified ingredients in planner estimates — /Users/quincypbu/Personal-Apps/grocery-tracker/planner-engine.js:82-82
  For recipe ingredients marked “to taste,” filtering out null amounts removes the requirement entirely. A recipe-added Salt row previously produced “Missing quantity” and an incomplete estimate; it now produces no planner row and a confirmed zero-cost estimate. Keep these components so the estimator can flag the missing quantity instead of silently treating it as no need.

- [P2] Preserve separate purchases when splitting measurement dimensions — /Users/quincypbu/Personal-Apps/grocery-tracker/planner-engine.js:82-82
  When two recipes contribute incompatible measures for the same ingredient, this creates multiple planner rows with the same manual reference. In `refreshGroceries`, both select the same shopping item and the second overwrites the first item's planner data. Reproducing Rice at 2 lb plus 3 cup yielded a $7 planner estimate but only the $3 volume purchase in Shopping. Give these requirements separate checkout rows, or retain an incomplete combined requirement until they can be represented safely.

- [P2] Apply package-price conversion to recipe components — /Users/quincypbu/Personal-Apps/grocery-tracker/planner-engine.js:82-84
  The early return bypasses the package-size conversion immediately below it. With a recipe requiring 4 packs of Cream cheese and a saved price of $2 per 8 oz package, the base correctly estimated four packages at $8; this change reports incompatible units and excludes the cost. Pack-based ingredients exist in the shipped recipes. Apply the existing package-price conversion to the gross components before returning them.

- [P2] Migrate legacy recipe rows that already have stock metadata — /Users/quincypbu/Personal-Apps/grocery-tracker/recipe-model.js:90-90
  Older recipe-created rows can lack `recipeOrigin` but already contain `recipeStock`, because the base version saved that metadata during refreshes. These rows now permanently fail ownership detection and never reach the adoption logic. Reproducing a legacy 2 lb Rice requirement previously reduced to 1 lb left its shopping amount at 1 lb after all pantry stock was removed; the base recalculated it to 2 lb. Handle this saved legacy state before enforcing the origin marker, while preserving genuinely manual rows.

### Pass 3 — `codex review --base 79d65f2` at `488557e`
All 110 tests passed, but additional reproductions exposed an understated shopping estimate and an automatic overwrite of a manual quantity. Both regressions arise from the changed logic.

Full review comments:

- [P2] Explicitly flag multi-measure needs instead of retaining net amounts — /Users/quincypbu/Personal-Apps/grocery-tracker/planner-engine.js:83-83
  When pantry stock fully covers one measurement dimension, a mixed-measure recipe line can have a single-unit shopping quantity. This branch retains that already-reduced quantity, so `estimate()` subtracts stock again instead of flagging the mixed requirement. Reproduced with recipes requiring 2 lb plus 3 cups of rice and matched pantry stock containing 2 lb plus 1 cup: shopping correctly shows 2 cups, but the planner reports a complete estimate for only 1 cup. Explicitly flag multiple components or preserve their gross requirements without duplicate references.

- [P2] Distinguish manual entries from pre-release recipe lines — /Users/quincypbu/Personal-Apps/grocery-tracker/recipe-model.js:92-93
  A manually created line with a note beginning with `For ` now qualifies for automatic ownership when its quantity happens to equal the recipe's remaining need. Reproduced by manually adding 1 lb of rice with the note `For dinner`, keeping 1 lb in the pantry, and adding a recipe requiring 2 lb: after pantry stock changes to zero, refresh overwrites the manual quantity with 2 lb and sets `recipeOrigin=true`. Restrict adoption to identifiable legacy recipe-generated records, and ensure newly created manual entries cannot enter this migration path.

### Pass 4 — `codex review --base 488557e` at `b61f591`
All 112 tests passed, but the tightened ownership check introduces a reproduced migration regression for truncated recipe-generated notes.

Review comment:

- [P2] Preserve migration for truncated recipe-button notes — /Users/quincypbu/Personal-Apps/grocery-tracker/recipe-model.js:92-93
  For pre-release snapshots containing large recipe selections, `addRecipeSelection` truncates generated notes to 1,000 characters, potentially removing the suffix this regex requires. Those legitimate recipe lines now fail adoption and stop recalculating when pantry stock changes. Reproducing with ten long recipe names left Rice at 9 lb after its remaining pantry pound was removed, although the required purchase became 10 lb. Handle truncated generated notes without reverting to accepting every manual note beginning with `For `, and cover this migration case with a test.

Pass-4 P2: noted, not changed. The state it describes (a line carrying `recipeStock` without `recipeOrigin` whose
note was truncated at 1,000 characters) can only come from a build between `4478ae8` and `79d65f2`, which was never
pushed, deployed or installed; no device holds it. The adoption rule stays as the exact button sentence.

## Noticed, not changed
- `addIngredients` (Shopping → "Paste several items") still skips a line when a pantry row of the same name is
  marked Have; it is not a recipe button and is outside the brief.
- README's Pantry bullet still says "manual Have/Low/Out"; status words in the app are In Stock / Low Stock / Out of Stock / Needs quantity / Needs recount.
- A recipe unit written `fillet (5–6 oz)` (en dash range) is a count unit, not a weight; `fillet (6 oz)` converts.
- The header version badge still reads "07".
- Local main was two commits ahead of origin (`417c33f` AGENTS.md, `e61d268` ignore pantry photos); this push carries them.
- An untracked `.DS_Store` sits in the working tree (ignored by hand, never added).

## Deploy (added after the push)

| Item | Value |
|---|---|
| Merge | `pantry-math` fast-forwarded into `main` at `9ec3755608678d70739376078132a7bb5248d283`; pushed `16c7b91..9ec3755` (no force) |
| Workflow | Deploy to GitHub Pages run 47230757624: success (`gh run watch --exit-status`) |
| Live | https://pokerbrainupgrade-a11y.github.io/grocery-tracker/ serves `grocery-v9-pantry-math`; 42 of 42 built files byte-identical to `dist/` |
| Live walk | `tests/pantry-math-browser.mjs` against the live URL: 6/6 PASS, offline reload on the v9 cache, test data cleared (report `local-playwright-results/pantry-math-live/report.json`, local) |
| Gate (2026-12-04) | PASS on 2026-12-03: all six stages committed, 112/112 tests, 6/6 walk scenarios, 0 open P0/P1 |
