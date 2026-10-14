
y# Unified Pantry & Essentials Inventory — Authoritative Contract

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
| Product identity | Exact name (trimmed, case-insensitive) or a **user-approved alias**. No fuzzy matching, stemming or substitutions. An alias already owning stock/history is refused. |
| Quick-add & batch | Single item and multi-line text (`2 lb chicken`, `1 1/2 cup rice`). Rows with no quantity or an unknown unit are held for review, never guessed. |
| Units | Conversions only within mass, volume, or identical count units. Incompatible units are flagged, never converted. |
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
