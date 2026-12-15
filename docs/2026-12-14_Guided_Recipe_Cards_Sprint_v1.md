# Guided Recipe Cards Sprint — Brief v1

- **Issued:** 2026-12-14 by the household owner (Q). Venture PERS. This is not Anubis work.
- **Class:** software + rule. No AI runs inside the app. You (Claude Code) write recipe content at build time; the app only displays it.
- **Repo:** `~/Personal-Apps/grocery-tracker` (public; a push to `main` deploys to GitHub Pages; a failing test blocks the deploy).
- **Live site:** https://pokerbrainupgrade-a11y.github.io/grocery-tracker/
- **Two releases:** Release A = the cooking card works on every recipe. Release B = hand-written guides and photos for every recipe.
- **Gate:** Release A live 2026-12-15. Release B live 2026-12-17 with 124 of 124 recipes opening in the cooking card and 22 of 22 acceptance checks passing on the live site. If B misses the date, ship the finished recipes and report the rest by name. Release A already covers the unfinished ones.

## 1. What Q asked for

1. Every recipe in the app opens as an interactive cooking card: overview → options → ingredient checklist → equipment checklist → one step at a time with timers → completion screen.
2. The cook is a **beginner**. Any cooking term (simmer, fold, sear, dice) can be tapped for a plain definition and how to do it.
3. Photos: free stock photos first, and they must be **accurate** to the dish or action. Generate an image (Gemini or ChatGPT in Q's browser) only where no accurate stock photo exists.
4. It is an upgrade to the existing recipe experience. Same stack, same storage, same look.

Q does not hand-write code and is not a verification step. Finish without asking him, except under "Stop rules" (section 12).

## 2. What is already true (checked against commit `eb138df` on 2026-12-14)

| Fact | Detail |
|---|---|
| Stack | Plain HTML/CSS/JS modules, no runtime packages, no framework. Node 20+. `npm test` = 112 of 112 passing |
| Recipes | 118 regular (12 starter, 12 Healthy, 10 AIP, 84 Saved Videos) + 6 Family = **124**, plus any Q added on his device |
| Recipe record | `id, name, url, ingredients` ("Name \| amount \| unit" lines), `notes` (the method), `baseServings, minutes, kind, protein, collection, style, timeLabel, originalIngredients, sourceCompleteness` |
| Method text | All 118 regular recipes have numbered steps in `notes`: 485 steps in total, 2 to 9 per recipe |
| Missing amounts | 65 recipes state no amounts at all and 103 have at least one unstated amount (`\| taste \| to taste`). Saved Videos: 12 Full, 49 Ingredients only, 23 Partial |
| Family | `family-recipes.js` is frozen. Free-text methods, ingredient lines as strings, handwritten-card photos, own checklists in `state.familyChecklists` |
| Detail screen | `renderRecipeDetail` / `openRecipe` in `app.js`, inside `<dialog id="recipe-dialog">`. The planner calls the same `openRecipe` |
| Tiles and photos | `recipe-view.js` + `recipe-art.js`. 32 recipes have AI-made art in two atlas images (about 313 px per dish, too small for a large photo). 86 have no photo |
| Storage | One snapshot in IndexedDB (`local-storage.js`), saved by `change(fn, notice, renderUI)` in `app.js`, checked by `validate()` in `model.js`. Backup export/import covers the whole state |
| Scaling | `servingsMultiplier`, `recipeShoppingRows`, `parseRecipeIngredients` in `recipe-model.js`; units and fractions in `units.js` |
| Security policy | `index.html` allows only its own files: no inline styles or scripts, no outside images. All photos must be files in the repo |
| Pinned lists | Every new module must be added to `build.mjs` **and** `ASSETS` in `sw.js`. Cache name is pinned in `tests/recipes.test.mjs`, `tests/pages-browser.mjs`, `tests/pantry-math-browser.mjs`. Tests also ban `innerHTML` and `fetch(` in `app.js` |

Re-check any row you depend on. If the code disagrees with this table, the code wins; note it in the progress file.

## 3. Hard rules (all stages)

- **Q's data survives.** His lists, pantry, plans and edited recipes live only on his devices. Every new state field is optional. A backup from before this sprint must still import. A damaged cooking session is dropped on its own; it must never block the app from loading.
- **Source recipes are never edited.** Do not touch the records in `starter-recipes.js`, `healthy-recipes.js`, `aip-recipes.js`, `facebook-recipes.js`, `family-recipes.js`, or the handwritten photos. Guides live in separate files keyed by recipe ID.
- **Nothing is invented.** No made-up amounts, times, temperatures, servings or substitutions. An unstated amount shows as "Amount not stated". An unstated time gets no timer.
- **Added help is labelled.** Anything the recipe did not say (tips, food-safety temperatures, definitions, implied equipment) appears under a visible "Kitchen note" label. Each step has an "Original wording" toggle showing the source line word for word.
- Family ingredients never enter shopping lists, pantry, staples or meal-plan additions. Cooking never changes pantry stock or shopping lists.
- No new runtime packages, accounts, API keys, sign-ups, servers or spending. No Vercel.
- Keep every path relative. Stage files by name, never `git add .`. Never commit `pantry_photos/`, `*.local`, `.env*`. Never force-push or rewrite history.
- Unrelated problems are listed under "Noticed, not changed" in the verification record. Do not fix them.

**Out of scope:** meal-planner search next to Swap; recipe import from a photo or link; cross-device sync; redesign of other screens.

## 4. State on disk

Create `docs/2026-12-14_Guided_Cards_Progress.md` at Stage 0 and update it at the end of every stage and every recipe batch: stage, commit, test count, recipes done (by ID), photos done, blockers, next action. A fresh session must be able to resume from this brief, that file and the git log alone. Commit at each stage exit.

## 5. Stages

### Stage 0 — Baseline, and land two finished commits that never reached GitHub

On 2026-12-12 two commits were built and tested but GitHub `main` stayed at `eb138df`: (1) shopping-list checkbox fix with an "In cart" section, (2) network-first service worker plus a "Refresh app" button (cache `grocery-v11-network-first`). This sprint depends on the second: without it, phones keep showing the old version.

1. `git fetch`; compare local `main` with `origin/main`; read `AGENTS.md` and `README.md`. If the checkout has uncommitted changes, leave them alone and work in `git worktree add ../grocery-tracker-cook` instead.
2. If `origin/main` already has a commit titled "Shopping list: one checkbox behavior…", skip to step 4.
3. Otherwise look for `~/Downloads/2026-12-12_Grocery_Checkbox_And_Refresh_v2.patch`, then the clone `~/Downloads/grocery-fix-1212b`. Apply both commits to an up-to-date `main` with `git am`, run `npm test` (expect 113 passing) and `npm run build`, push `main`, and confirm the deploy. Q already approved and tried to push this. If neither source exists, do not rebuild the checkbox fix: report it as missing and continue, but in Stage 6 make the service worker network-first yourself, because photo and guide updates need it.
4. Record the baseline test count. Create branch `guided-cards`. Save a pre-sprint backup fixture in `tests/fixtures/` (synthetic data, all current state fields) and a test that it still validates and imports.

### Stage 1 — Guide engine (`guide-model.js`)

One function, `guideFor(recipe)`, returns the same shape for every recipe. It has two sources:

**a) Authored guide** from `guides/` when one exists for the ID **and** its `source` hash matches the recipe's current `ingredients` + `notes` (Family: the original card text). If Q edited the recipe on his device the hash differs: use the built-in parser and show "Built from your edited version".

**b) Built-in parser** for everything else, including recipes Q adds later. Plain rules, no AI:
- Each numbered line = one step. An unnumbered line *between* numbered lines is also a step (pumpkin pies "FILLING: …"). Lines before step 1 = "Before you start". Lines after the last step = "Notes"; `Source:` and `Completeness:` go to the source block.
- No numbered lines: each non-empty line is a step. Empty method: show the checklists and "No instructions saved. Add them in Edit recipe."
- List an ingredient on a step when its name appears in that step. If it appears in only one step, show its amount. If it appears in several, show "Recipe total: …" so a total is never mistaken for a step amount.
- Timers and temperatures only from text in the step ("20–25 minutes", "425°F").

**Authored guide shape** (adjust names to house style, keep the meaning):

```js
{
  source: '<hash of ingredients + notes>',
  description: 'One sentence, 140 characters max, using only facts in the recipe.',
  equipment: [{ id, name, basis: 'stated' | 'implied' }],
  variations: [{ id, label, options: [{ id, label, overrides }] }],
  steps: [{
    id, title,                       // title: 2–5 words, starts with a verb
    text,                            // beginner wording; amounts inserted by token, never typed
    uses: [{ row, share } | { row, amount, unit } | { row, words: 'a pinch' }],
    temp: { f, for: 'oven' | 'inside' | 'oil' },
    timers: [{ id, label, min, max }],   // seconds
    tip,                             // shown under "Kitchen note"
    original: [1],                   // which source line(s) this came from
    photo                            // technique photo slug, optional
  }],
  unplaced: [{ row, reason }],       // ingredient the source never uses in a step
  conflicts: [{ text }]              // source contradicts itself; shown, not fixed
}
```

**Amounts in steps are tokens, not typed text,** so changing servings updates the sentence. Times and temperatures do not scale. Parser-built steps keep the source sentence, so when servings change they also say "Amounts in this sentence are for N servings; use the amounts listed below." When servings differ from the recipe's own, show: "Times and pan sizes are written for N servings. Go by the doneness cues."

**Exit:** all 124 recipes return a valid guide from the parser alone. Tests cover the pumpkin-pie inner line, an all-unstated recipe, an empty method, an edited recipe and a Family recipe. Commit.

### Stage 2 — Cooking sessions (`cook-session.js`)

Optional `state.cookSessions`, keyed by recipe ID: source hash, servings, chosen variations, gathered ingredients, gathered equipment, completed steps, current step, timers (status, duration, `endsAt` timestamp, remaining time when paused), started, updated, completed.

- Save through the existing `change(fn, notice, false)` path so it lands in the same snapshot and backup. A tap must feel instant: if tap-to-screen exceeds 100 ms in Chrome with 4× CPU slowdown, add a lighter save path that skips the grocery and planner recalculation but uses the same store and queue.
- `render()` rebuilds the recipe dialog today. It must not rebuild, scroll or close an open cooking card.
- Strict shape check per session; bad or unknown sessions are removed on load and on import, and everything else loads.
- If a guide changes between app versions, keep the checkmarks that still match and move to the nearest valid step.
- If storage is blocked, the card still works for the visit and says progress will not be saved.

**Exit:** tests for two recipes in progress independently, resetting one only, reload restore, old backup import, damaged session dropped, backup round trip. Commit.

### Stage 3 — The cooking card (`cook-view.js`)

One component for every recipe. Full screen on phones, centred panel on larger screens, built as its own `<dialog>`. Entry points: **Start cooking** (or **Resume · step 3 of 7**) in the recipe detail screen, on Family cards, and in recipes opened from the planner. Tiles show a small "In progress" mark.

1. **Overview** — large photo, title, description, servings, time, oven temperature if stated. Recipes store total minutes only, so show "Total 35 min". Show prep, cook or rest times separately only when the source states them. Saved Videos that are not Full show: "This video didn't state every amount," with the link to the video when there is one. Servings and minutes that a record's notes call placeholders are shown as "Servings not stated" or "Time not stated", never as facts.
2. **Options** — servings, plus variations when they exist. Hidden when there is nothing to choose. Family recipes with no stated servings get batch size ½×, 1×, 2×.
3. **Ingredients** — checkbox, exact amount, strikethrough when gathered, "6 of 11 gathered", progress bar. Optional ingredients are labelled and do not count toward completion.
4. **Equipment** — same behavior. Implied items carry the Kitchen note label.
5. **Guided step** — one at a time: segmented progress bar (done, current and upcoming look different without relying on color alone), "Step 3 of 7", photo if one exists, title, instructions with amounts, this step's ingredients, temperature, timer, Kitchen note, Original wording, **Back** and **Complete step**. An "All ingredients" button opens the list without leaving the step. Unchecked items warn once and never block.
6. **Completion** — photo, "Mission accomplished!", confirmation, steps completed, **Make another batch** (asks first, resets this recipe only), **Copy complete recipe** (plain text: ingredients at the chosen servings, every step, source; uses the existing copy helper with its fallback).

**Timers**
- Time left always comes from the saved end timestamp, recalculated every 250 ms and on page show, visibility change and load. Start, pause, resume, reset. Several timers may run at once. Finishing never advances the step.
- A range ("20–25 minutes") starts at the low end. At the low end it says "Check it now" and offers a button for the remaining 5 minutes. Under 30 seconds: text only, no timer.
- Finished: on-screen banner, sound (unlocked by the Start tap), vibration where supported. A small strip shows running timers on every other tab; tapping it returns to the step.
- Keep the screen awake while a card is open using the browser's wake lock when available, and request it again when the app returns to view. (iPhone home-screen apps support this from iOS 18.4.)
- **Known limit, say it in the app:** a web app cannot sound an alarm while the phone is locked or another app is open. Next to the timer: "Keep this screen open to hear the alarm." On return, a missed timer says "Finished 4 min ago".

**Look** — warm digital cookbook built from the existing tokens in `styles.css`: Georgia headings, system body text, neutral surfaces, `--accent` as the only accent, generous space, thin dividers, rounded photos and buttons. No gradients, glass effects or decorative motion. Body text in steps at least 18 px, main buttons at least 56 px tall, all touch targets at least 48 px, safe-area padding, visible focus, full keyboard use, screen-reader labels, step changes announced.

**Exit:** real-browser test (`tests/cook-mode-browser.mjs`, same pattern as `pantry-math-browser.mjs`) walks a full session at 320, 375, 390, 430, 820 and 1280 px wide with no overflow and no console errors. Look at the screenshots yourself and fix what looks wrong. Commit.

### Stage 4 — Tap-to-learn cooking terms (`glossary.js`)

Terms in step text are tappable: dotted underline in the accent color, opening a bottom sheet over the step. Closing returns to the same place. A running timer keeps running. A "Cooking terms" list, searchable, is also reachable from the card.

Each entry: **what it means** (one sentence, no jargon) · **how to do it** (2–4 short steps) · **what it looks like when it's right** · **common mistake** · photo when an accurate one exists.

Write entries in plain adult language. Example:

> **Simmer** — Cook in liquid that is just below boiling.
> *How:* 1. Bring the liquid to a full boil. 2. Turn the heat down to low or medium-low. 3. Adjust until only small bubbles break the surface.
> *Looks right:* a few small bubbles every second, gentle steam.
> *Common mistake:* leaving it at a hard boil, which toughens meat and burns sauce to the pan.

**Coverage, from a scan of all 124 recipes** (number = recipes using it): internal/oven temperature 44, bake 33, slice 22, simmer 18, brown 16, season 16, toss 16, roast 15, chop 14, preheat 14, whisk 13, sear 12, blend 12, fold 10, boil 10, layer 10, whip 9, sauté 8, fry 8, dice 8, cube 8, crisp 8, soften 6, dredge/coat 6, separate an egg/yolk 6, shake 6, wilt 5, grill 5, shred 5, drizzle 5, press 5, rise/proof 4, rest 4, grease a pan 4, cream butter and sugar 3, beat 3, mince 3, halve 3, roll out 3, muddle 3, skin-side/seam-side down 3, and 1–2 each: braise, knead, scald, zest, quarter, purée, cut in (pastry blender), glaze, pinch, broil, steam, deep-fry, punch down, florets, marinate, reduce, baste, caramelize, slice across the grain, fork-tender, coats a spoon, temper, peaks, roux, score, infuse, render, lukewarm, heaping. Also: "to taste", tsp/tbsp/cup measuring, and the pans and tools the recipes name (skillet, saucepan, Dutch oven, sheet pan, pastry blender, meat thermometer). Re-scan and add anything you find.

**Matching rules:** written word rules only. Match inflections (simmer, simmering). Longest phrase wins. Link a term once per step. Never match ingredient names: *brown* sugar, *cream* cheese, *baking* powder, *whipping* cream, *roasted* red peppers as a product, *ground* beef, *seasoning* packet.

**Food safety:** meat, poultry, fish and egg steps get a Kitchen note with the USDA safe internal temperature when the recipe states none, naming USDA as the source. Confirm the current numbers on foodsafety.gov or usda.gov before writing them. If a recipe states a different number, show the recipe's number and the note side by side.

**Exit:** a test proves every listed term has an entry, every entry is used or searchable, and no false match from the list above. Commit.

### Release A

First write three full guides by the Stage 5 rules, because checks 7 and 8 need them: Crispy Pork Carnitas, Ancestral Blend Beef Enchiladas with Siete Red Sauce, Quincy Choco Chip Cookies. Then run section 9, checks 1–20; every other recipe uses its parser-built guide for now. Bump the cache name, update the pinned tests, merge to `main`, push, confirm the deploy run succeeded and the live site serves the new version. Update the progress file, then continue without stopping.

### Stage 5 — Hand-written guides for all 124 recipes (`guides/*.js`, one file per collection)

Read each recipe and write its guide. Do not script-generate the text. Batches of about 12, one commit each, in this order: Healthy → Starter → AIP → Family → Saved Videos Full → Partial → Ingredients only.

- Split crowded source steps into single actions a beginner can follow. "Cook quinoa; marinate; grill" is three steps. Keep the source's order, amounts, times and temperatures. Say when to start something early ("Start the quinoa now; it cooks while the chicken marinates") only when the source order allows it.
- Put the exact amount in every step that uses the ingredient, including splits ("2 tbsp of the 3 tbsp olive oil", "half the lemon juice").
- Variations only where the source offers them. Known: carnitas and pulled chicken (slow cooker low or high), fajita wraps alternative, Toffee Squares (bars or chocolate chips; almonds or toffee chips), ramen skillet swaps, strawberry milk swaps. Re-scan for others. Two recipes are never merged into one.
- Family: convert ingredient lines into rows but keep each original line verbatim beside it. "(opt)" = optional. Conflicts such as Peach Cobbler "6 T heaping" with the side note "12 T" are shown as written, not resolved.
- Saved Videos without amounts: guide the actions, show "Amount not stated", and do not guess.

**Data checks, as tests that run on every push:**
1. Every authored guide's hash matches its recipe.
2. For each ingredient with a stated amount, the step shares add up to the recipe total, or it is listed in `unplaced` with a reason.
3. Every number, time and temperature in a step exists in the source record or is a split or remainder of a source amount, unless it is in a labelled Kitchen note.
4. Every source line is covered by at least one step, the notes or "Before you start".

After each collection, re-read three finished guides against their source as a skeptical beginner. Fix patterns, not just instances.

### Stage 6 — Photos

**Targets:** one finished-dish photo for each of the 124 recipes, and a library of about 50–70 technique photos shared by steps and glossary entries (dicing an onion, simmering sauce, shredding pork). One technique photo can serve many steps. Not all steps need a photo; a missing photo beats a wrong one.

**Sources, in order**
1. Pexels, Unsplash (free photos only, not Unsplash+), Pixabay. All allow free use in an app without a key when you download from the photo page. Read each site's license page once at the start and record the date read.
2. Wikimedia Commons: public domain, CC0 or CC BY only, with the credit shown.
3. Generated, only when nothing in 1–2 passes the accuracy check: Claude in Chrome with Q's signed-in Gemini, then ChatGPT if Gemini refuses or hits its limit. No API keys and no upgrades. Stop for the day at a limit. Label these "AI-generated".

Never use food blogs, Google Images results, Facebook video frames, Getty, Shutterstock or other watermarked sources. If a site refuses a direct download, use Claude in Chrome on the photo page. Do not try to get around the block.

**Accuracy check: open and look at every image before accepting it.** It passes only if:
- the dish is the same kind of dish in the same form (bowl, taco, soup, sheet pan);
- the main protein matches;
- nothing visible contradicts the recipe. For AIP meals: no cheese, eggs, tomato, peppers, nuts, grains or seeds;
- step photos match both the action and the main ingredient. Chicken in a pan does not illustrate searing steak;
- no faces, brand logos, watermarks or text.

Log rejects and why. Family recipes: the new photo is the finished dish only, and the handwritten card stays available and untouched.

**Files:** `recipe-photos/hero/<recipe-id>.jpg` (1200×900, 140 KB max) and `recipe-photos/technique/<slug>.jpg` (900×675, 90 KB max); `sips` on the Mac resizes. Total budget 25 MB. `photo-credits.js` records file, what it shows, source page, photographer, license, date and stock/generated. Show a small credit under each large photo and fix the old "Food images are AI-generated" captions so each photo is described truthfully. Good alt text on all.

**Offline:** do not add these photos to the install-time `ASSETS` list, because one failed download would break the whole install. Save them when first viewed, and preload a recipe's photos when Start cooking is tapped. Lazy-load tiles. Use the new photo everywhere the recipe appears; keep the atlas art as the fallback.

If no browser is connected to Claude Code, do sources 1–2 as far as direct downloads allow, keep the neutral fallback for the rest, list them by recipe and carry on.

### Release B

Full section 9, merge, push, confirm the deploy, verify live.

## 6. Conflicts in the original spec, already decided

| Spec says | Decision |
|---|---|
| Recipe-specific imagery, not stock | Q changed this on 12-14: accurate stock first, generated second |
| Show prep and cook time | Only total time is stored. Show total; split only when the source states it |
| Exact quantities in every step | Where the source has none, show "Amount not stated" |
| Timers accurate in the background | The time is always correct. The sound needs the app on screen; the app says so |
| Photo on each step | When an accurate one exists |
| Existing recipe data stays intact | Guides sit in separate files and are ignored if the recipe changes |

## 7. How to work

- Run the stages in order. Follow the Codex rule in `~/.claude/CLAUDE.md` as it stands; do not add review rounds of your own.
- Match existing code style. Keep `app.js` changes to wiring.
- If your context gets long, update the progress file, commit, and continue from it.

## 8. Tests

Keep all existing tests green; change an existing assertion only when this brief changes the behavior it pins, and list each one. New suites: guide parser, guide data checks, sessions, timers (fake clock: background 10 minutes, reload mid-timer, pause across a reload, clock at zero while closed), glossary matching, photo files and credits, plus the browser walk.

## 9. Acceptance checks

Run in a real browser against the built app with synthetic data (tag it `test:true`), then again on the live site in a fresh browser profile. Record each as pass or fail with what you saw.

1. Recipes from all five groups (Starter, Healthy, AIP, Family, Saved Videos) plus a newly added one render through the same component.
2. Ingredient checkboxes check, uncheck, count and persist.
3. Optional ingredients do not block completion (roasted tomato pepper soup).
4. Equipment checkboxes do the same.
5. Counters, bars and step segments are accurate throughout.
6. Back and Complete step work; Back does not reset anything.
7. A variation updates every affected step, time and amount (carnitas low ↔ high).
8. Changing servings updates the checklist **and** the amounts inside step sentences.
9. Timers start, pause, resume, reset; two run at once.
10. Timers are right after 10 minutes in the background and after a reload.
11. A finished timer alerts and does not advance the step; a missed one says how long ago.
12. Refresh mid-recipe restores the same step, checks and timer.
13. Two recipes in progress stay independent; resetting one leaves the other.
14. Completion screen is correct; Make another batch asks first.
15. Copy complete recipe gives full, readable plain text.
16. Tapping "simmer" and "fold" shows a definition and steps, then returns to the same place.
17. No false term links ("brown sugar").
18. No overflow or clipped controls at 320, 375, 390, 430, 820, 1280 px.
19. A pre-sprint backup imports; lists, pantry, planner, edited recipes and Family checklists are unchanged; full suite green.
20. Cooking works offline after the recipe has been opened once online.
21. All 124 recipes open with an authored guide and the four data checks pass.
22. Every large photo has passed the accuracy check, loads, and has a credit; none is mismatched.

**Full walkthrough on the live site:** cook "Ancestral Blend Beef Enchiladas with Siete Red Sauce" end to end: gather, 6 servings, every step, the bake timer, tap three terms, refresh midway, finish, copy, reset. Then one Family recipe (Quincy Choco Chip Cookies) and one Saved Video with no amounts.

## 10. Record

Write `docs/2026-12-17_Guided_Cards_Verification_v1.md` (use the real finish date): stages, commits, test counts before and after, each check with evidence, photo counts by source, recipes with unstated amounts, conflicts found in the recipes, "Noticed, not changed". Update `README.md` and the `AGENTS.md` facts this changes, including how to add a guide for a new recipe.

## 11. Done

Done means all of these, provable by this session alone:
1. Releases A and B are merged and pushed to `main`, and both deploy runs succeeded.
2. The live site serves the new cache name.
3. Checks 1–22 pass on the live site, or each failure is listed with its cause.
4. The verification record is committed.

## 12. Stop rules

Stop and report if: an old backup would fail to load; a stage cannot go green after two honest attempts; something needs a new runtime package, server, account or spending; or a deploy fails twice. Do not merge with a failing check from 1–20. Missing photos or a missing browser connection are **not** reasons to stop.

## 13. Final report to Q

Plain language, past tense, no code terms. What he can now do, in five lines or fewer. Then:

`STATUS — Release A: [commit] · Release B: [commit] · tests: [pass/total] · checks: [n/22] · recipes with authored guides: [n/124] · photos: [stock n · generated n · missing n] · live URL: [url] · blockers: [none / list]`

List components and files changed below that line. Add a MANUAL STEPS block only for things only Q can do, written as: where, do, expect, if not.
