# Pantry Math Sprint — Brief v1

- **Issued:** 2026-12-03 by the household owner (Q). Venture PERS.
- **Class:** software + rule. No AI anywhere in the app. Every match and conversion is a written rule Q can read and edit.
- **Repo:** ~/Personal-Apps/grocery-tracker (public; GitHub Pages deploys on push to `main`; a failing test blocks the deploy).
- **Branch:** `pantry-math`. One commit per stage. Merge + push only at Stage 6.
- **Gate:** all six stages committed, full test suite green, all 6 walk scenarios pass — 2026-12-04.

## Why

The recipe buttons (Add to Costco / Add to Sprouts on a recipe, "selected recipes", and the meal-list buttons) all run
`addRecipeSelection` in `recipe-model.js`. Today it skips an ingredient if a pantry row with the exact same name is
marked `have`, and otherwise adds the full recipe amount. Problems Q wants fixed:

1. It never subtracts. 0.5 lb on hand + 2 lb needed → adds nothing. Low stock → adds the full 2 lb.
2. Units don't line up. There are two unit tables (`planner-engine.js` `units` and `recipe-model.js` `units`, different bases)
   and two name normalizers (`identity` and `norm`). "dozen" isn't a unit. A bag can't be compared to ounces.
3. Stock is whole units only in practice. Q needs half / quarter bags and real counts (12 eggs vs 18 eggs).
4. Names must match exactly. "grass-fed ground beef" in the pantry does not cover "lean ground beef" in a recipe.

## Read first

`AGENTS.md`, `README.md`, `docs/inventory-contract.md`, `model.js` (`validate`, `norm`, `item`), `inventory-model.js`,
`planner-engine.js` (`identity`, `units`, `measure`, `convert`, `recipeNeeds`, `collectNeeds`, `estimate`),
`recipe-model.js`, `planner-integration.js`, `inventory-view.js`, `app.js` (`addFromRecipe`), `sw.js`, `tests/`.
Run `npm test` before touching anything and record the pass/fail count as the baseline.

## Hard rules (all stages)

- **Q's data must survive.** His real pantry lives in browser IndexedDB on his devices. Every new field is optional.
  A backup exported from the current `main` must still pass `validate()` and import cleanly. Add a test that loads a
  fixture of today's state shape (with pantry rows, products, inventoryEvents, lists with recipeAmounts) and proves it.
- Planning a recipe still never consumes stock. Manual shopping entries keep their identity, quantity and store (contract rule D).
- Stock is counted **once** across both store lists. The same 1 lb of beef can never reduce the Costco and the Sprouts need twice.
- Only usable stock counts: confirmed, not in conflict, not expired, amount > 0 (same rules as `availableStock`).
- Keep every path relative (site lives under `/grocery-tracker/`). No new runtime packages. No Vercel anything.
- Stable rules (descriptor words, unit words, plural exceptions) live in one reference module, not scattered in logic.
- Never commit `pantry_photos/`, `*.local`, `.env*`. Never `git add .` — add files by name.
- Do not fix unrelated things you notice. List them in the verification record under "Noticed, not changed".

## Stage 1 — One unit system

- Create `units.js` as the single source for unit words, dimensions (mass, volume, count) and factors.
  `planner-engine.js` (`measure`, `convert`), `recipe-model.js` (`recipeShoppingRows`, `combineRows`) and
  `inventory-model.js` (`quickUnits`, `parseInventoryBatch`) all import from it. Delete the duplicate tables.
- Keep today's behaviour: mass↔mass and volume↔volume convert; different count units (bag vs can) never silently convert.
- Add count words so they stop being flagged: `dozen` (= 12 each), `jar`, `box`, `carton`, `tub`, `loaf`, `bunch`,
  `head`, `clove`, `piece`/`pieces`, `slice`, `stick`, plus plurals.
- **Exit:** suite green, no behaviour change except the added words. Commit: "Unify unit tables".

## Stage 2 — Partial amounts

- Batch text and the single quick-add accept: `1/2 bag rice`, `1 1/2 bag rice`, `half bag rice`, `quarter bag spinach`,
  `three quarter bag` / `3/4 bag`, `18 eggs`, `1 dozen eggs`, `1.5 dozen eggs` (→ 18 each).
- Pantry edit form, for container-type units (bag, box, jar, container, carton, tub, bottle, pack, loaf): a whole-number
  stepper plus fraction chips **0 · ¼ · ½ · ¾** so "1 bag + ½" is two taps. For `each` items: a whole-number stepper with a
  "+12" (dozen) shortcut. Mobile-friendly, V7 styling.
- Show amounts as fractions everywhere a person reads them (1½ bag, ¼ bag), not 1.5 / 0.25.
- **Exit:** parser and UI tests for every example above. Commit: "Partial pantry amounts".

## Stage 3 — Package sizes (how one product's count unit converts)

- Each product can carry optional package sizes Q enters once, e.g. rice `1 bag = 25 lb`, black beans `1 can = 15 oz`,
  spinach `1 bag = 10 oz`, chicken broth `1 carton = 4 cup`. Global built-in: `1 dozen = 12 each`.
- `convert` uses a product's package size only for that product. No guessed densities, ever: cups of rice vs pounds of
  rice stays "can't compare" unless Q entered a size that bridges them.
- Pantry edit form gets a "Package size" field ("1 [unit] = [amount] [unit]"). Stored on the product record in
  `planner.products`, validated (positive, ≤ 100000, known units), included in backups.
- **Exit:** tests: 0.5 bag rice (1 bag = 25 lb) covers a 2 lb recipe need; no size set → flagged, not converted.
  Commit: "Per-product package sizes".

## Stage 4 — Name matching (replaces exact-only)

This deliberately amends the contract's "exact name only, no fuzzy matching" rule. Still no fuzzy matching — every match
comes from a written rule or Q's own approval.

Matching order for a recipe ingredient against pantry products:
1. Exact name (trimmed, case-insensitive).
2. A link Q approved (existing aliases, plus a new "counts as" link Q sets in the Pantry screen).
3. **Core-name rule:** strip listed descriptor words and fat ratios, singularize the last word, compare.
   - Strip list (marketing/quality words that don't change what the food is): organic, grass-fed, grass fed,
     grass-finished, grass finished, pasture-raised, pasture raised, free-range, free range, cage-free, wild-caught,
     wild caught, farm-raised, natural, all-natural, non-gmo, hormone-free, antibiotic-free, no antibiotics,
     humanely raised, regenerative, local, premium, lean, extra-lean, extra lean; fat ratios like `80/20`, `85/15`,
     `90/10`, `93/7`, `96/4`, `93% lean`.
   - **Never strip** (they change the food): salted, unsalted, low-sodium, reduced-fat, fat-free, skim, whole, 2%,
     sweetened, unsweetened, boneless, skinless, bone-in, ground, cooked, raw, canned, dried, frozen, fresh, smoked,
     and cut names (breast, thigh, wing, loin, chuck, sirloin…).
   - Plural rule: trailing `s`/`es` on the last word, with an exception list (hummus, asparagus, molasses, couscous,
     swiss, grits).
4. A "don't match" pair Q set blocks rule 3 for those two names.

- Several pantry rows can match one ingredient (grass-fed ground beef + lean ground beef): add them together when the
  units convert.
- Every shopping line shows what was counted: "Counted: grass-fed ground beef 1 lb".
- Pantry screen: per product, "Counts as…" (link) and "Don't match with…" (block). Both stored, validated, in backups.
- The weekly planner (`collectNeeds` / `estimate`) and `availableStock` use the same matcher — one system, not two.
- Update `docs/inventory-contract.md`: add a dated section "Rule changes 2026-12-03 (owner-approved)" covering
  stages 1–5 and mark the old exact-only rows as superseded. (The stray `y` before the title on line 2 may be fixed
  while editing this file.)
- **Exit:** tests: grass-fed ground beef covers lean ground beef; "egg" covers "eggs"; unsalted butter does NOT cover
  salted butter; chicken breast does NOT cover chicken thigh; a "don't match" pair blocks a core-name match.
  Commit: "Rule-based product matching".

## Stage 5 — Recipe buttons subtract what you have

Replace the have/skip check in `addRecipeSelection` (single recipe, selected recipes, meal-list buttons):

```
need   = total recipe requirement for the product across every recipe contribution on both lists
have   = usable matched stock, converted to the need's unit (Stages 1, 3, 4)
buy    = max(0, need − have)
```

- `buy = 0` → not added (and a purely recipe-driven line already on a list is removed or zeroed; manual lines untouched).
- Units can't be compared → add the full need and flag the line: "Can't compare: you have 1 bag, recipe needs 2 cup.
  Set a package size." Never treat it as zero owned silently.
- Rows with status Needs quantity / Needs recount don't count as owned; the line says so.
- Line note: "Recipe needs 2 lb · You have 0.5 lb (grass-fed ground beef) · Buying 1.5 lb".
- When pantry stock changes, recipe-driven lines recalculate. Lines Q edited by hand (the existing `ownsAmount`
  logic) and manual lines keep his numbers.
- The result message reports: added, reduced, skipped (fully covered), flagged.
- **Exit:** tests for every walk scenario below plus: two recipes both needing beef subtract stock once; stock split
  across Costco and Sprouts lists counted once; re-tapping the same recipe doesn't double. Commit: "Recipe buttons
  subtract pantry stock".

## Stage 6 — Verify, record, ship

1. `npm test` — full suite green. Report baseline count → final count and every new test file.
2. Backup check: the Stage-0 fixture of today's state imports and validates; export → import round-trip keeps package
   sizes, links and partial amounts.
3. Bump the service-worker cache version in `sw.js` so phones pick up the new build. `npm run build`.
4. Walk scenarios, run in a browser against the built app with a fresh test profile (tag the test data `test:true`
   in product notes, then clear it):
   1. Pantry 0.5 lb grass-fed ground beef; recipe needs 2 lb lean ground beef → list gets 1.5 lb, note names the beef counted.
   2. Pantry 18 each eggs (entered as "1.5 dozen eggs"); recipe needs 6 eggs → nothing added, reported as covered.
   3. Pantry ½ bag rice, package size 1 bag = 25 lb; recipe needs 2 lb rice → nothing added.
   4. Pantry 1 bag spinach, no package size; recipe needs 2 cup spinach → 2 cup added and flagged "can't compare".
   5. Pantry unsalted butter 1 lb; recipe needs salted butter 4 oz → 4 oz added (no match).
   6. Two recipes each need 1 lb ground beef, pantry has 1 lb → 1 lb total added, not 2.
5. Write `docs/2026-12-04_Pantry_Math_Verification_v1.md` (repo convention): stages, commits, test counts, each scenario
   pass/fail with what was seen, contract changes, "Noticed, not changed".
6. Merge `pantry-math` into `main`, push. Confirm the GitHub Actions deploy run succeeded (`gh run list`) and the live
   site at https://pokerbrainupgrade-a11y.github.io/grocery-tracker/ serves the new service-worker version.

## Stop rules

- Stop and report if: an existing backup would fail `validate()`; a stage's tests can't go green after two honest
  attempts; a change would require a new runtime package, a server, or AI; or the deploy run fails.
- Stop before merging if any walk scenario fails.
- Never force-push. Never rewrite history.

## Report to Q (plain language, past tense)

- Status against: committed → pushed → deploy green → walk scenarios passed → verification record written.
- What changed on his screens, in plain words.
- A MANUAL STEPS block for a non-coder: export a backup on his phone first, then reload the app so the new version
  loads, then the 3-minute phone check (scenarios 1, 2 and 4 with his real pantry), and exactly what to reply.
