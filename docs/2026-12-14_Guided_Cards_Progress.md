# Guided Recipe Cards — progress

Brief: `docs/2026-12-14_Guided_Recipe_Cards_Sprint_v1.md`. Resume from this file, the brief and `git log`.

- **Work happens in:** worktree `~/Personal-Apps/grocery-tracker-cook` on branch `guided-cards` (the Mac checkout
  `~/Personal-Apps/grocery-tracker` stays on `main`). `node_modules` there is a symlink to the main checkout's
  (excluded in `.git/info/exclude`).
- **Browser walks:** Playwright from `~/Personal-Apps/boundless-neon/node_modules/playwright/index.mjs`, `dist/`
  served under `/grocery-tracker/`.

## Current

| Field | Value |
|---|---|
| Stage | Done — Release B live (checks 22 of 22 on the live site) |
| Last commit | see `git log -1` on `guided-cards` |
| Tests | 150 of 150 (`npm test`) |
| Recipes with authored guides | 124 of 124 |
| Photos | 124 hero (76 stock · 48 generated) · 63 technique (stock) · 0 missing · 21 MB |
| Blockers | none |
| Next action | none — record: `docs/2026-12-14_Guided_Cards_Verification_v1.md` |

## Stage log

### Stage 0 — 2026-12-14
- Local `main` was at `f320dd0`; fast-forwarded to `origin/main` `eb138df` (no local changes, only untracked
  `.DS_Store` and `local-playwright-results/`).
- **The two 12-12 commits are missing.** `origin/main` has no "Shopping list: one checkbox behavior…" commit.
  `~/Downloads/2026-12-12_Grocery_Checkbox_And_Refresh_v2.patch` does not exist. `~/Downloads/grocery-fix-1212b`
  and `~/Downloads/grocery-fix-1212` are fresh clones at `eb138df` with clean status, no stash, no other branch
  and a reflog of only the clone. Per the brief: the checkbox fix is not rebuilt; the network-first service
  worker is built in Stage 6 (done earlier if Release A needs it — see Decisions).
- Baseline: `npm test` 112 of 112 at `eb138df`.
- Facts table re-checked against the code: 12 starter, 12 Healthy (incl. the two 12-12 enchilada recipes),
  10 AIP, 84 Saved Videos (12 Full, 49 Ingredients, 23 Partial), 6 Family = 124. 485 numbered steps, 2–9 per
  recipe, every regular recipe has numbered lines. 65 recipes state no amounts; 103 have at least one
  `| taste |`. Cache is `grocery-v10-enchiladas`. All rows match.
- Pre-sprint backup fixture: `tests/fixtures/backup-2026-12-14-pre-guided-cards.json`, built by
  `tests/fixtures/make-pre-guided-fixture.mjs` from `eb138df` code (synthetic, `test:true`; every state field,
  an edited built-in recipe, a hand-added recipe, Family checklists, a receipt batch). Test
  `tests/pre-guided-backup.test.mjs` — proven to fail when `validate()` was deliberately broken, then restored.

### Stage 1 — 2026-12-14
- `guide-model.js`: `guideFor(recipe)` (authored guide while its `source` hash matches, else the parser),
  `parseGuide`, `checklist`, `resolveStep` (amount tokens `{n}` and `{n:total}`), `applyChoices`,
  `overviewFacts`, `recipeText`, `validGuide`, `readTimers`, `readTemp`. Registry `guides/index.js` (empty).
- `original` in a step = 1-based line numbers of the recipe's `notes` (Family: of the card text).
- All 124 recipes parse: 506 steps, 109 timers. `tests/guide-model.test.mjs` (9 tests); three were proven to
  fail against deliberately broken code (FILLING line, hash check, unstated amounts).
- Wired: `guide-model.js` in `build.mjs` and `sw.js` ASSETS; `guides/` copied whole by the build and
  `guides/index.js` in ASSETS.

### Stage 2 — 2026-12-14
- `cook-session.js`: optional `state.cookSessions[recipeId]` = {v, source, servings, batch, choices, gathered,
  equipment, done, view, step, timers, started, updated, completed}. Strict per-session check (`validSession`,
  unknown keys rejected); `cleanSessions` drops bad sessions and sessions for unknown recipes. `validate()` in
  `model.js` is unchanged, so a damaged session can never stop the app loading.
- Timers keep `endsAt`; time left is always `endsAt − now`. Pause stores `remaining`. Range timers start at
  the low end; `extendTimer` adds the rest once. `tick` marks finished timers with `finishedAt` = end time.
- `app.js` wiring only: `cleanSessions` on load and on Import backup.
- `tests/cook-session.test.mjs` (8): two recipes independent, reset one, reload restore (fake IndexedDB),
  pre-sprint backup import, damaged/unknown sessions dropped on load and import, backup round trip, guide
  change reconcile, fake-clock timers (10 min background, reload mid-timer, pause across reload, zero while
  closed), two timers at once. Three proven to fail against broken code.

### Stage 3 — 2026-12-14
- `cook-view.js` (`mountCook`, `cookLabel`, `inProgress`): own `<dialog id="cook-dialog">` (full screen on
  phones, centred panel from 820 px), help sheet `<dialog id="cook-sheet">`, timer strip `#cook-strip` on the
  main screen. Views: overview → options (servings, or ½×/1×/2× batch for Family and placeholder-servings
  recipes; variations) → ingredients → equipment → steps → done. One warning for unchecked ingredients, never
  a block. Timers tick every 250 ms from `endsAt`, also on pageshow/visibilitychange/focus; finished timers
  ring (Web Audio, unlocked by the Start tap) and vibrate; wake lock while open, re-requested on return.
- Entry points: "Start cooking" / "Resume · step N of M" in the recipe screen (so also from the planner) and
  on Family cards; "In progress" mark on tiles. `app.js` wiring only; the copy helper now takes any text.
- Saving goes through `change(fn,'',false)`. Measured tap-to-screen at 4× CPU: worst 18 ms (checkbox) and
  17 ms (Complete step) → no lighter save path needed.
- `tests/cook-mode-browser.mjs`: full session at 320/375/390/430/820/1280 — PASS, no overflow, no clipped or
  short controls, no console errors. Screenshots in `local-playwright-results/cook-mode/` (looked at 320,
  375, 390, 820, 1280; fixed: empty photo box with wrong "Your own creation" text, scaling note on steps
  with no amount, Original wording marker, tools row in the top bar, heading offset at 1280, Back wrap at 320).
- **Existing assertion changed (brief §8):** `tests/ui.test.mjs` asserted Family cards have 0 buttons (to
  prove no store buttons). They now carry one "Start cooking" button each; the assertion now checks every
  Family button is the cooking button and none mentions Costco, Sprouts or Add.

### Stage 4 — 2026-12-14
- `glossary.js`: 110 entries (means · how 2–4 steps · looks right · common mistake), all brief terms plus
  re-scan finds (season, strain, mash, soak, melt, sprinkle, brush, peel, scoop, chill, scramble, grate,
  dust, pipe, bloom, confit, garnish, tender-crisp, fragrant, opaque, heat levels, air fry, sous vide, mixer,
  food processor, blender, loaf pan, baking dish, roll into balls, pinch together). Matching: one regex,
  longest phrase first, inflections listed per term, once per step, `NEVER` list + the recipe's own
  ingredient names masked. Term tap opens `#cook-sheet`; "Cooking terms" list is searchable.
- Food safety (`safetyNotes`): USDA numbers confirmed on FoodSafety.gov "Safe Minimum Internal Temperature
  Chart" (page last reviewed 2024-11-21; read 2026-12-14): steaks/roasts/chops 145°F + 3 min rest; ground
  meat and sausage 160°F; poultry 165°F; fish 145°F or flakes; shrimp/crab/scallops pearly and opaque; egg
  dishes 160°F. Note goes on the last step that cooks that food; none when the recipe states the same number;
  both shown when it differs. Fixed during testing: a step borrowed another food's stated temperature.
- `tests/glossary.test.mjs` (4); three proven to fail against broken code. Browser walk still PASS at all six
  widths with term links (tap area ≥48 px via padding).

### Release A — 2026-12-14 (local)
- Three hand-written guides: `guides/healthy.js` (Siete enchiladas, 12 steps), `guides/aip.js` (carnitas, 7 steps,
  slow cooker low/high variation that also changes the overview time), `guides/family.js` (Quincy cookies, 7 steps;
  the card lists "Bake" before "Roll into balls", so the guide rolls first and says so in a Kitchen note).
- The card now shows "Before you start" lines (overview), the recipe's closing notes (last step) and any
  ingredient a guide leaves out of the steps (Ingredients view). Import placeholders ("Servings not stated; set to
  4…") are not repeated there; the overview already says it.
- `tests/guide-data.test.mjs`: the four Stage 5 data checks on every authored guide, plus a test that breaks a
  guide seven ways and expects each check to report it; variation and serving checks; every guides/*.js file is in
  the service worker list. Proven to fail against broken code (variation time removed; a source line uncovered;
  a guide file missing from sw.js).
- `tests/guide-model.test.mjs`: two parser tests now call `parseGuide` directly (they pin parser behaviour;
  `guideFor` returns the authored guide for those recipes now).
- Service worker is network-first (the missing 12-12 commit, done here so phones pick up Release A).
  `tests/sw.test.mjs` runs `sw.js` against a fake network and cache; both tests failed against the old
  cache-first worker.
- Cache `grocery-v11-guided-cards`; pinned in `tests/recipes.test.mjs`, `tests/pages-browser.mjs`,
  `tests/pantry-math-browser.mjs`.
- **Section 9 checks 1–20: 20 of 20 PASS locally** (`tests/acceptance-browser.mjs`, built app on
  127.0.0.1:8792, synthetic data). Fixed on the way: "Watch the video" link was under 48 px tall at 320 px.
  `tests/cook-mode-browser.mjs` PASS at all six widths. Planner and pantry-math browser suites PASS.
- **Noticed, not changed** (fail identically on `main` `eb138df`, not part of the deploy gate):
  `tests/pages-browser.mjs` expects the last recipe page to hold 8 (it holds 10 since the two 12-12 enchilada
  recipes); `tests/saved-videos-browser.mjs` expects "116 of 116 recipes" (there are 118);
  `tests/inventory-browser.mjs` compares a state that now includes the starter lettuce wraps recipe.

### Release A — live 2026-12-14
- `main` fast-forwarded `eb138df..0b84d78`, pushed; Pages deploy run 49450206086 succeeded; live `sw.js` serves
  `grocery-v11-guided-cards`. Checks 1–20 on the live site, fresh Playwright profile: **20 of 20 PASS**
  (`local-playwright-results/acceptance-live-A/report.json`).

### Stage 5 — 2026-12-14
- 121 guides written by hand in 11 batches by parallel writer sessions, each on its own recipe list, against
  `docs`-style rules (scratch `stage5/WRITER_BRIEF.md`), each batch checked with the four data checks before
  merging, then merged and committed one batch per commit in order Healthy → Starter → AIP → Family → Saved
  Videos Full → Partial (2) → Ingredients (4). Own skeptical re-reads: Healthy chicken bowls, Peach Cobbler (Family),
  plus the writers' own three-per-batch re-reads.
- Two slips, both fixed forward: the Starter commit (3cec53e) went in with 3 parser-pinned tests failing (they
  now call `parseGuide`); the batch merge imported but never registered `VIDEO_GUIDES`, caught by the
  new "all 124 recipes open with a hand-written guide" test and fixed in 9859dbd. Batch commits since use a script
  that refuses to commit unless the full suite shows 0 failures.
- `cookAmount` shows 0.333/0.666 as ⅓/⅔ (hot cocoa water).
- Writers' notes on source gaps (missing temps, unused ingredients, conflicts) are kept for the record's
  "Noticed, not changed" list; sources were not edited.

## Decisions and notes
- "to taste" rows show "Amount not stated" on checklists: 527 rows use `taste | to taste`, and in Saved Videos it
  means no amount was given. Authored steps say "to taste" where the recipe does (salt, pepper).
- Variation options may carry `overrides.time` (≤80 chars, numbers from the source) shown as the overview time.
- Fixture maker runs `initializeInventory` + `refreshRecipeLines` before saving, because the app runs both on
  every load and save; without them the fixture was a state the app never writes.

## Recipes done (authored guides)
- All 124 (Release A: Siete enchiladas, carnitas, Quincy cookies; Stage 5: the other 121).

## Photos done
- All 124 recipes have a hero (76 stock, 48 generated with Gemini and labelled); 63 technique photos serve 139 steps and 34 terms. Review record: `tests/fixtures/photo-review.json`.

### Stage 6 — photos — 2026-12-14
- Pilot proved the routes: web-fetch for photo pages, curl from the image CDNs, the Commons API with a generic
  client name. An Unsplash internal-API call was refused by the session's safety check and was not retried.
- 12 stock batches (10 hero, 2 technique) ran in parallel agents; each logged rejects with reasons. Every
  accepted photo was then looked at again on a contact sheet beside its recipe name and ingredients, and
  24 more were rejected in that review (wrong form, extra foods, AIP risks, two duplicates of one photo).
  The review record is `tests/fixtures/photo-review.json`; check 22 fails on any photo missing from it.
- Duplicate guard: `tests/photos.test.mjs` fails when one file or one source page serves two recipes
  (proved failing on the sweet-butter-rolls / texas-roadhouse-rolls pair before that pair was resolved).
- Totals after stock: 76 hero, 63 technique (139 steps and 34 glossary terms point at them), about 12 MB.
- 48 recipes had no accurate stock photo; these go to generation (Gemini in Q's Chrome), labelled
  "AI-generated image (Gemini)".
- Generation: 48 images in Q's Gemini (Chrome), one regenerate (tomato soup had a cream swirl), no hard stop.
  Each was viewed on a contact sheet beside its recipe; prompts are recorded in the review record. Generated
  images share the source `https://gemini.google.com/` (the chat URL is private), so the same-source test now
  applies to stock photos; identical files are still caught by the byte check.
- Checks 21 and 22 added and proved failing (a broken guide hash; a photo missing from the review record).
  Local run with stock photos only: 22 of 22.
- Cache bumped to `grocery-v12-guided-photos`.

### Release B — live 2026-12-14
- Local: 22 of 22, cook-mode walk PASS at 320–1280 px, photo screens viewed at 390 and 1440 px.
- `main` fast-forwarded `0b84d78..3829fcc`, pushed; Pages deploy run 49461665344 succeeded; live `sw.js` serves
  `grocery-v12-guided-photos`. Live checks 1–22 in fresh profiles: **22 of 22**. Live walkthrough
  (`tests/live-walkthrough-browser.mjs`): PASS.
- Record: `docs/2026-12-14_Guided_Cards_Verification_v1.md`; rejects: `docs/2026-12-14_Guided_Cards_Photo_Rejects.md`.
