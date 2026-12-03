# Unified Pantry & Essentials Inventory — Authoritative Contract

- **Issued:** October 11, 2026 (household owner)
- **Project:** personal-grocery-tracker
- **Branch:** `feature/weekly-meal-planner`
- **Gate:** October 17, 2026

This document is the source of truth for inventory behaviour. It supersedes earlier
planner rules **only where explicitly stated below**. All other V7/V8 and Weekly Meal
Planner rules (see `WEEKLY_PLANNER_VERIFICATION.md`, `README.md`) still apply.

Out of scope for this feature: pushing, merging, deploying, modifying production data,
and any V8 household-sync work. Inventory products and stock history are device-local
until a separate, approved sync change.

---

## 1. Confirmed rule changes (supersede earlier rules)

### A. Weekly Essentials are optional for generation
- A household can generate a five-meal plan with **no Essentials configured** and
  without ticking any "reviewed" control.
- Configured Essentials contribute to shopping requirements; their absence never blocks
  planning.
- *Superseded:* the earlier rule "Review Weekly Essentials and confirm the list before
  generation".

### B. Eater count defaults to 2
- When no household eater count exists, the planner initialises it to **2**.
- Users control servings per meal from **2–6**; the active value is displayed and
  persisted.
- An absent value is never interpreted as zero people and never produces zero portions.
- *Superseded:* the earlier rule "Set the household eater count before generating".

### C. Incomplete information does not block planning
- Missing prices or quantities are **visibly flagged** per line and in the budget panel.
- Unknown prices are **never treated as zero** for approval: an incomplete estimate is
  labelled *Incomplete* (never *Within budget*), and the known portion alone is still
  checked against the allowance.
- The plan is generated; totals are distinguished as **Price-confirmed**, **Estimated**
  (any estimated or stale price), or **Incomplete** (unknown prices/quantities).
- T12's intent is preserved: incomplete data is identified accurately.
- *Superseded:* "Complete essentials / existing grocery estimates first" and "five
  recipes must have complete prices" as generation blockers.

### D. Manual grocery entries are preserved
- One product identity may be shared across stores for stock and recipe calculations.
- Manually entered grocery lines keep their **identity, quantity and assigned store**.
  Separate manual entries are never silently deleted or merged because their product
  identities match. Separate manual entries for the same product **add together**.

---

## 2. Inventory functionality

| Capability | Rule |
|---|---|
| One authoritative inventory | `state.pantry` is the single materialised stock view, one row per product across stores. |
| Product identity | *Superseded 2026-12-03 for covering recipe needs — see §6.* Exact name (trimmed, case-insensitive) or a **user-approved alias**. No fuzzy matching, stemming or substitutions. An alias already owning stock/history is refused. Identity (which row holds the stock) still works this way; what may *cover* a recipe need is wider under §6. |
| Quick-add & batch | Single item and multi-line text (`2 lb chicken`, `1 1/2 cup rice`). Rows with no quantity or an unknown unit are held for review, never guessed. |
| Units | *Amended 2026-12-03 — see §6.* Conversions only within mass, volume, or identical count units, plus a product's own package sizes. Incompatible units are flagged, never converted. |
| Minimum / target | Essentials carry optional `minimum` and `target`. When owned − planned recipe use < minimum, shopping restores to `target`. |
| Status | `In Stock`, `Low Stock` (below minimum), `Out of Stock`, `Needs quantity` (unconfirmed), `Needs recount` (conflict). |
| Reorder | Products below minimum list the quantity required to reach target. |
| Stock-change history | Immutable events in `planner.inventoryEvents` (`adjustment`, `purchase`, `preparation`). Each line is `set`, `delta` or `remove` and records the event IDs it observed (`parents`). |
| Recount corrections | A recount is a `set` that observes every prior event for the product and resolves any conflict. |
| Conflicting recounts | Two counts that did not observe each other, or a change the count did not observe, mark the row *Needs recount*; it is never silently resolved and is excluded from availability. |
| Persistence / offline | Stored with the rest of the state in IndexedDB/local backup; works offline via the service worker. |

### Consumption, purchases and idempotency
- **Planning a recipe never consumes inventory.**
- **Recording consumption deducts once**: marking a meal prepared writes one
  `preparation` event (`prep:<week>:<index>`) with the actual scaled quantities. A
  repeat is rejected.
- **Recording a completed purchase replenishes once**: one `purchase` event per receipt
  ID. A repeat is rejected and neither stock nor spending changes.
- **Planned checkout estimates are separate from actual recorded spending.** Only
  recorded receipts/purchases count as spending; a purchase's stock event and spending
  record share an ID and are counted once.

---

## 3. Shopping calculations

Per product and measurement dimension:

```
buy = max(0, recipe + legacyWeekly + max(stockTargetTopUp, manualTotal) − ownedUsable)
stockTargetTopUp = target   if (owned − recipe) < minimum   else 0
```

- `recipe`: unprepared planned meals, scaled by servings.
- `legacyWeekly`: older fixed weekly Essentials (amount per week).
- `manualTotal`: sum of manual shopping entries for that product (additive; rule D).
  A manual entry for a stock-target product counts toward that top-up, not on top of it.
- `ownedUsable`: confirmed, non-conflicting, unexpired, compatible-unit stock.
- The calculation breakdown is shown per line. Packages are whole and chosen after
  aggregation. Proteins (meat, poultry, seafood) are Sprouts-only.
- Costco/Sprouts lists and the **$200 weekly / $800 calendar-month** budget checks
  (America/Phoenix, Monday weeks) are unchanged.

## 4. Interface
Pantry & Essentials screen: stock list with status, single and batch quick-add,
editable quantities/units, minimum/target editor, alias management, recount workflow,
restock controls. Preserve V7 styling, recipe photos, Family Meals separation, AIP
integration and mobile responsiveness.

## 5. Verification expectations
- Classify every pre-existing test failure as (1) obsolete because of a rule above or
  (2) a real defect. Only category 1 assertions may change, each explained in the
  verification record.
- Automated inventory tests cover: empty Essentials, default eater count, recipe
  deductions, quantity normalisation, manual-item preservation, purchases, consumption,
  idempotency, recounts, persistence and stock targets.
- Success: a household can initialise stock, generate five meals, deduct quantities
  already owned, produce an accurate grocery list, record changes, and reload without
  losing state.

---

## 6. Rule changes 2026-12-03 (owner-approved) — Pantry Math sprint

Brief: `docs/2026-12-03_Pantry_Math_Sprint_v1.md`. These rows supersede the two rows marked above and the
README line "Have pantry ingredients … are skipped". Everything is a written rule a person can read and edit;
there is no AI and no fuzzy matching anywhere in the app.

### 6.1 One unit system (Stage 1)
- `units.js` is the only unit table: words, dimensions (mass, volume, count) and factors. Every module imports it.
- Mass converts to mass, volume to volume. A count word converts only to itself (a bag is never a can).
  `each` and `dozen` share one count dimension: **1 dozen = 12 each** (the one built-in bridge).
- Count words accepted without review: each, dozen, bag, box, jar, carton, tub, bottle, pack, loaf, bunch, head,
  clove, piece, slice, stick, can, container, case, roll, and their plurals. Anything else is held for review.

### 6.2 Partial amounts (Stage 2)
- Typed amounts: `1/2`, `1 1/2`, `1.5`, `half`, `quarter`, `three quarter(s)`, `1½`, `2 and a half`.
  `1 dozen eggs` is stored as 12 each; `1.5 dozen eggs` as 18 each.
- The Pantry form has a whole-number stepper; container units (bag, box, jar, container, carton, tub, bottle,
  pack, loaf) get 0 · ¼ · ½ · ¾ chips; `each` gets a +12 shortcut.
- Wherever a person reads an amount it is shown as a fraction (1½ bag, ¼ bag), not 1.5 / 0.25.

### 6.3 Package sizes (Stage 3)
- A product may carry package sizes Q enters once: `1 bag = 25 lb`, `1 can = 15 oz`, `1 carton = 4 cup`.
  Stored on the product in `planner.products[].packages`, validated (positive, ≤ 100000, known units), in backups.
- A size converts **only that product's** amounts. No density is ever guessed: without a size, cups of rice
  and pounds of rice stay "can't compare" and the line is flagged.

### 6.4 Matching a recipe ingredient to pantry products (Stage 4)
Order (`inventory-model.js matchPantry`; word lists in `match-rules.js`):
1. Exact name (trimmed, case-insensitive).
2. A link Q approved: an alias, or a **"Counts as…"** link set in the Pantry screen.
3. **Core-name rule**: strip the listed marketing words (organic, grass-fed, pasture-raised, free-range,
   cage-free, wild-caught, natural, non-GMO, hormone-free, antibiotic-free, humanely raised, regenerative,
   local, premium, lean, extra-lean …) and fat ratios (80/20, 85/15, 93% lean …), make the last word singular
   (exceptions: hummus, asparagus, molasses, couscous, swiss, grits), then compare. Words that change the food
   are never stripped: salted/unsalted, low-sodium, reduced-fat, fat-free, skim, whole, 2%, sweetened,
   boneless, skinless, bone-in, ground, cooked, raw, canned, dried, frozen, fresh, smoked, and cut names.
4. A **"Don't match with…"** pair Q set blocks rule 3 for those two names.

- Several pantry rows may cover one ingredient (grass-fed ground beef + lean ground beef); they add together
  when the units convert. Each shopping line shows what was counted: "Counted: grass-fed ground beef 1 lb".
- The weekly planner (`collectNeeds` / `estimate`), `availableStock` and the recipe buttons use this one matcher.
- Identity for *holding* stock is unchanged: one row per exact name or alias.

### 6.5 Recipe buttons subtract what you have (Stage 5)
For Add to Costco / Add to Sprouts on a recipe, "selected recipes" and the meal-list buttons:

```
need = total recipe requirement for the product across every recipe contribution on both lists
have = usable matched stock, converted to the need's unit (6.1, 6.3, 6.4)
buy  = max(0, need − have)
```
- Usable stock only: confirmed, not in conflict, not expired, amount > 0 (as `availableStock`). Rows that
  show *Needs quantity* or *Needs recount* do not count, and the line says so.
- Stock is counted **once** across both store lists and across every line it covers. Planning a recipe never
  consumes stock. Manual lines keep their identity, quantity and store (rule D); hand-edited amounts are kept.
- `buy = 0`: nothing is added to the shopping list. The line is kept at zero under **Covered by your pantry** so its
  need still counts (a second recipe cannot reuse the same stock) and it returns to the list if stock drops. Manual
  lines are untouched. Stock is allocated Costco list first, then Sprouts, each in the order lines were added.
- Units that cannot compare: the full need is added and the line is flagged "Can't compare: you have 1 bag,
  recipe needs 2 cup. Set a package size." It is never treated as zero owned silently.
- Each line notes "Recipe needs 2 lb · You have ½ lb (grass-fed ground beef) · Buying 1½ lb". When pantry
  stock changes, recipe-driven lines recalculate. The result message reports added, reduced, skipped
  (fully covered) and flagged.

