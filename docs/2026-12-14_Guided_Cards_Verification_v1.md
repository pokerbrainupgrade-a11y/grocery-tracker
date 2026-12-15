# Guided Recipe Cards — verification record

Brief: `docs/2026-12-14_Guided_Recipe_Cards_Sprint_v1.md`. Progress log: `docs/2026-12-14_Guided_Cards_Progress.md`.
Finished 2026-12-14, America/Phoenix. Live site: https://pokerbrainupgrade-a11y.github.io/grocery-tracker/

## Result

- **Release A** — `main` fast-forwarded `eb138df..0b84d78` (12 commits), Pages deploy run 49450206086 succeeded,
  live `sw.js` served `grocery-v11-guided-cards`; checks 1–20 on the live site: 20 of 20.
- **Release B** — `main` fast-forwarded `0b84d78..3829fcc` (35 commits), Pages deploy run 49461665344 succeeded,
  live `sw.js` serves `grocery-v12-guided-photos`; checks 1–22 on the live site in fresh browser profiles:
  **22 of 22** (2026-12-15T04:24Z, i.e. 2026-12-14 21:24 Phoenix); live walkthrough: PASS.
- Tests: 112 of 112 before the sprint (`eb138df`), **150 of 150** after (`npm test`).
- Recipes with a hand-written guide: **124 of 124**.
- Photos: **124 heroes** — 76 stock (Pexels 50, Unsplash 16, Wikimedia Commons 7, Pixabay 3) and 48 generated with
  Gemini, labelled "AI-generated image (Gemini)"; **63 technique photos** (Pexels 59, Unsplash 2, Commons 1,
  Pixabay 1) shown on 139 steps and 34 glossary terms. Missing heroes: 0. Size: 16 MB heroes + 5.1 MB technique
  (budget 25 MB). None is in the install list.

## Stages

| Stage | What happened | Commits |
|---|---|---|
| 0 | Local `main` fast-forwarded to `eb138df`; the two 12-12 commits were not found anywhere, so the checkbox fix was not rebuilt and the network-first service worker was built in this sprint. Baseline 112 of 112. Pre-sprint backup fixture made. | see progress log |
| 1–4 | Cook card, sessions, timers, glossary, guide model and parser; Release A guides for enchiladas, carnitas and cookies; network-first service worker. | Release A range |
| A | Local 20 of 20, live 20 of 20. | `0b84d78` |
| 5 | 121 more guides by hand in 11 batches (Healthy → Starter → AIP → Family → Saved Videos), each batch checked by the four data checks before its commit. | `6875dea` … `9859dbd` |
| 6 | Photo pilot, 12 stock batches, a contact-sheet review of every accepted photo (22 more rejected or replaced), 48 generated images, checks 21–22, cache bump. | `d373c4a` … `721ce12` |
| B | Local 22 of 22 and cook-mode walk PASS at 320–1280 px; merged, pushed, deployed; live 22 of 22 and walkthrough PASS. | `3829fcc` |

## Checks on the live site (Release B, fresh profile per check)

Evidence is what the browser saw; full report kept at `local-playwright-results/acceptance-live-B/report.json`
(not committed). Script: `tests/acceptance-browser.mjs`.

| # | Check | Result | Seen |
|---|---|---|---|
| 1 | Recipes from all five groups plus a newly added one render through the same component | PASS | Grass-Fed Beef Chili: 7 steps; Ancestral Blend Beef: 12 steps; Crispy Pork Carnitas: 7 steps; Quincy Choco Chip: 7 steps; Cheesy Chicken Patties: 4 steps; Test Added Rice: 2 steps — all in #cook-dialog |
| 2 | Ingredient checkboxes check, uncheck, count and persist | PASS | checked 3, unchecked 1 → "2 of 15 gathered"; after reload the same two boxes were still checked |
| 3 | Optional ingredients do not block completion (roasted tomato pepper soup) | PASS | 16 rows, 2 marked Optional and left unchecked; counter read 14 of 14 and the steps opened with no warning |
| 4 | Equipment checkboxes check, uncheck, count and persist | PASS | "2 of 7 ready" → uncheck → "1 of 7 ready", kept after reload |
| 5 | Counters, bars and step segments are accurate throughout | PASS | bar value/max tracked 1–4 of 15; 12 segments with done = steps completed and one current segment at each of steps 1–4 |
| 6 | Back and Complete step work; Back does not reset anything | PASS | Back from step 3 showed "Step 2 … · done"; done steps ["preheat","chop"] and gathered ["r0"] unchanged; Complete step moved to step 3 |
| 7 | A variation updates every affected step, time and amount (carnitas low ↔ high) | PASS | overview "Approximately 7–8 hours on low" → "4 hours 15 minutes on high"; step 3 "Cover and cook on high for about 4 hours, until the pork is tender enough to shred." with a 4:00:00 timer; back to low: "Cover and cook on low for 7–8 hours, until the pork is tender enough to shred." with 7:00:00 |
| 8 | Changing servings updates the checklist and the amounts inside step sentences | PASS | 6 servings: checklist spinach "3 cup"; step 6 "Stir in 3 cup baby spinach until it wilts. Then stir in ¾ cup of the enchilada sauce."; step 4 "Add 24 oz Ancestral Blend beef and the g…" |
| 9 | Timers start, pause, resume, reset; two run at once | PASS | paused clock held at 3:59; reset returned 4:00; soften and bake timers both running; strip read "Ancestral Blend Beef Enchiladas with Siete Red Sauce · 3:58 left · +1 more" |
| 10 | Timers are right after 10 minutes in the background and after a reload | PASS | bake timer 1080 s → 481 s after 10 min hidden → 480 s after reload; paused at 8:00 stayed 8:00 across a reload 5 min later |
| 11 | A finished timer alerts and does not advance the step; a missed one says how long ago | PASS | banner "Timer done: Ancestral Blend Beef Enchiladas with Siete Red Sauce — 4–5 minutes. Check it now.", still on step 3, timer said "Check it now. Finished just now."; missed bake timer: strip "Ancestral Blend Beef Enchiladas with Siete Red Sauce · Finished 23 min ago · +1 more", step said "Check it now. Finished 5 min ago." |
| 12 | Refresh mid-recipe restores the same step, checks and timer | PASS | button read "Resume · step 4 of 12"; reopened on step 4 with 3 gathered and the step 3 timer still running to the same end time |
| 13 | Two recipes in progress stay independent; resetting one leaves the other | PASS | carnitas reset from 1 done step to 0; the enchiladas session was byte-for-byte unchanged |
| 14 | Completion screen is correct; Make another batch asks first | PASS | "Mission accomplished!", "7 of 7 steps completed"; Make another batch asked "Start Quincy Choco Chip Cookies again? This clears its checkmarks, steps and timers. Other recipes are not affected."; Cancel kept the screen, OK cleared the session |
| 15 | Copy complete recipe gives full, readable plain text | PASS | status "Complete recipe copied."; 35 lines with name, ingredients, all 12 numbered steps and Kitchen notes; saved to copied-enchiladas.txt |
| 16 | Tapping "simmer" and "fold" shows a definition and steps, then returns to the same place | PASS | "simmer" on Grass-Fed Beef Chili step 6 → sheet "Simmer" → back to step 6; "fold" on Pasture-Raised Egg & step 5 → sheet "Fold" → back to step 5 |
| 17 | No false term links ("brown sugar") | PASS | cookie steps link only [Heat the oven, Beat, baking sheet, Bake] (no "brown" in "brown sugar"); enchilada step 4 links [browns, reaches] (no "Blend") |
| 18 | No overflow or clipped controls at 320, 375, 390, 430, 820, 1280 px | PASS | carnitas, cookies and a no-amounts Saved Video, every view and step, clean at 320, 375, 390, 430, 820, 1280 px (the enchiladas walk at the same widths is tests/cook-mode-browser.mjs) |
| 19 | A pre-sprint backup imports; lists, pantry, planner, edited recipes and Family checklists are unchanged | PASS | imported; 13 data sections and all 119 recipes identical to the file; Family checklists {"family-20261009-1":[0,3],"family-20261009-2":[5]}; the edited "Mediterranean Lemon Herb Chicken Bowls" opens its card with "Built from your edited version. These steps come straight from your recipe text." |
| 20 | Cooking works offline after the recipe has been opened once online | PASS | offline reload, opened the card, ran to step 4 of 12 with a timer and a term sheet |
| 21 | All 124 recipes open with an authored guide and the four data checks pass | PASS | 124 served recipes use their authored guide; each card opened and showed the authored step count; hash, shares, numbers, timers and coverage checks: 0 problems |
| 22 | Every large photo has passed the accuracy check, loads, and has a credit; none is mismatched | PASS | 187 photos load at full size with credits (124 heroes, 63 technique); every one is in the accuracy review; 124 heroes opened on their own recipe with their own credit; 139 steps and 34 terms point at real photos; 48 generated, 0 recipes without a photo |

**Walkthrough on the live site** (`tests/live-walkthrough-browser.mjs`, 390 px, fresh profile, no imported data):
enchiladas at 6 servings — gathered 15 ingredients and 7 tools, all 12 steps (photos on steps 2, 3, 4, 6, 12),
three terms ("Heat the oven" → Preheat, "Chop", "skillet") each returning to the same step, refresh at step 6
reopened on step 6 ("Resume · step 6 of 12"), bake timer started at 18:00, "12 of 12 steps completed", copied 35
lines including "24 oz", Make another batch asked first and cleared the session. Quincy Choco Chip Cookies 7 of 7.
Cheesy Chicken Patties (no amounts) showed "Amount not stated" on every row and finished 4 of 4. No console errors.

**Proof that the new checks can fail:** check 21 failed when one served guide's hash was broken; check 22 failed
when one photo was removed from the review record; the duplicate-photo test failed on the sweet-butter-rolls /
texas-roadhouse-rolls pair before that pair was resolved; the cache test failed before `sw.js` was bumped.

## Photos

- Sources in order: free Pexels, Unsplash and Pixabay photos; Wikimedia Commons public domain, CC0 or CC BY;
  generated last. Licenses read 2026-12-14 (`PHOTO_LICENSES` in `photo-credits.js`).
- Every accepted photo was looked at beside its recipe on a contact sheet. The review record is
  `tests/fixtures/photo-review.json` (with each Gemini prompt). Rejects with reasons (530 while searching, 22 in
  the final review, 1 regenerated image): `docs/2026-12-14_Guided_Cards_Photo_Rejects.md`.
- Known loose matches kept (the dish and form are right, a detail differs): spaghetti with full-size rather than
  mini meatballs; a plain chocolate-chip skillet cookie without the candy topping; cookoff chili topped with cheese
  and sour cream; pumpkin cream pies that look like plain oatmeal cream pies; stuffed peppers whole and with a
  rice-like grain; chicken bean soup with a chile topping; enchiladas whose tortillas look like flour; lamb chops
  without the root vegetables; peach cobbler with a dropped-biscuit top; Dutch apple pie as a small tart; s'mores
  bars from an 800×600 original (enlarged); PB-52 shown as a classic B-52.
- Generated images: Gemini in Q's signed-in browser, no hard stop, no limit hit. The full-size downloads carried
  no visible mark. The chat URLs are private to Q's account, so each entry's source is `https://gemini.google.com/`.
- Technique searches that found nothing accurate (those steps show no photo): simmering chicken soup, shredding
  chicken, searing steak bites, browning short ribs, roasting turkey breast, basting steak, checking internal
  temperature, whisking lemon dressing, pressing a crumb crust, cutting in shortening, grating cheddar, ginger or
  cucumber, mashing banana, melting marshmallows, beating cream cheese.

## Recipes with unstated amounts

65 recipes state no amounts at all and 103 have at least one row stored as `taste | to taste` (527 rows). Those
rows show "Amount not stated" on the checklist, and step text says "to taste" only where the recipe does. Guides
never add an amount.

## Conflicts found in the recipes (shown to the cook, sources unchanged)

- Quincy Choco Chip Cookies: the card says "Bake 10-12 min." before "Roll into balls"; the guide rolls first, then bakes.
- Peach Cobbler: "6 T. (heaping) Crisco" with a handwritten "12 T" beside it; shown as written.
- Bacon-Wrapped Date Dip: the summary crisps the bacon before wrapping; the cook is told to check the video.
- Perfect Italian Meatballs: step 3 uses soffritto vegetables that step 1 already mixed with tomatoes; the guide sets some aside first and says so.
- Copycat Texas Roadhouse Rolls: the video shows 2.5 cups flour, the recipe notes it as a typo; the guide uses 3.5 cups.

Seven ingredient rows the method never uses are listed under "Not used in a step" (for example the soup's
balsamic and sugar, the soufflé's Grand Marnier). Ten recipes offer choices (variations), all taken from the
recipe's own "or" lines.

## Noticed, not changed

- Three older browser scripts fail the same way on `main` `eb138df` and are not part of the deploy gate:
  `tests/pages-browser.mjs` expects 8 recipes on the last page (there are 10 since the two 12-12 enchilada
  recipes); `tests/saved-videos-browser.mjs` expects "116 of 116 recipes" (there are 118);
  `tests/inventory-browser.mjs` compares a state that now includes the starter lettuce wraps recipe.
- README's Features and Walk test still say 116 regular recipes (there are 118).
- Every built-in recipe now has a photo, so the two atlas images (about 7.5 MB, still in the install list) only
  serve as a fallback; they could leave the install list in a later sprint.
- GitHub Actions warns that Node 20 actions are being forced onto Node 24.
- Source gaps the guide writers met (kept as Kitchen notes or "check the video", never filled in): several bakes
  give no oven temperature (soufflé, raspberry lemon cheesecake, peppermint brownies, s'mores cookie bars, skillet
  cookie, devil's food cake, oven-fried catfish); some recipes list ingredients the method never uses (pumpkin pies'
  egg white; coconut soup and plantain hash sea salt; Grand Marnier in the soufflé); some lack a base (focaccia and
  star bread dough, gumbo roux and rice, s'mores bars flour and egg); counts that do not scale ("16 meatballs",
  "4 patties", the butter rolls' egg wash); Dutch Apple Pie fills a raw crust that has no ingredient row; the Pie
  Crust card never bakes the crust; the Best White Bread flour row has no amount.

## Test-assertion changes in this sprint

- Parser-pinned tests that used `guideFor` on recipes that now have hand-written guides call `parseGuide`.
- The "unstated servings/time" test covers both the parser and hand-written guides.
- Cache name pins moved `grocery-v10-enchiladas` → `grocery-v11-guided-cards` → `grocery-v12-guided-photos`
  (`tests/recipes.test.mjs`, `tests/pages-browser.mjs`, `tests/pantry-math-browser.mjs`).
- The same-source photo rule applies to stock photos only; identical files are caught for every photo.
- Acceptance check 15 expects "16 oz — Force of Nature" (the copied text's real format).
