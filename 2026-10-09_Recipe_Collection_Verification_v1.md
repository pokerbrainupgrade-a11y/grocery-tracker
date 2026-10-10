# Recipe Collection Verification — 2026-10-09 America/Phoenix

## Scope and classification
1. Software: starter-recipe merge, structured editor, recipe search/filter, selected-store ingredient button, batch multiplier, repeated-ingredient unit conversion, persistence and offline assets.
2. Rules: organic ingredients where an organic category exists; grass-fed/grass-finished beef; pasture-raised poultry/eggs; pasteurized grass-fed dairy; plain ingredients. Hero wraps are a disclosed requested exception. Do not invent organic wild-fish or mineral certifications.
3. AI: one-time recipe composition and recovered-recipe adaptation. No runtime AI.
4. Do not build: automatic retailer purchases, supplement prescriptions, live cloud sync, nutritional/medical claims or paid services.

## Recipe input
- 12 starter recipes: all eight requested dishes plus berry oat-bran breakfast bowl, lemon-dill salmon and mushrooms, egg-avocado skillet, and beef/sweet-potato bowls.
- Saved pumpkin recipe card was read; cookie and filling measures were retained. Shopping conversion combines butter, maple and vanilla.
- Earlier lettuce-wrap context used ground chicken; requested version uses diced thighs and retains the Asian sauce base.
- Hero product page lists isolated starch/protein. Organic certification was not verified; a strict-standard substitute is described in the recipe.
- Original household adaptations use source references: https://blog.thedolcediet.com/mike-dolce-20-minute-morning/ and https://bengreenfieldlife.com/article/nutrition-articles/what-ben-greenfield-eats-in-a-day/ . No endorsement is asserted.
- Food temperatures: https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart .

## Automated checks
- 28 tests passed, 0 failed (17 existing and 11 recipe checks).
- Syntax checks passed; static build includes 12 assets, including the two recipe modules.
- Verified starter merge preserves current lists/receipts/custom recipes; seed IDs preserve renamed edits; recipe edits preserve calendar references; pumpkin amounts convert correctly; double batch targets selected store; repeated click deduplicates; Have items/water skip; existing quantities/notes survive; invalid ingredients reject before mutation; unsafe URLs and duplicate recipe names reject; complete storage roundtrip; offline module inclusion; appropriate shopping categories.

## Limits and gate
- Same names match exactly after case/whitespace normalization. Brands and differently named receipt items stay separate for review.
- Existing buy amounts remain user-controlled. Separate scheduled recipes do not sum their requirements automatically.
- Actual phone/installed/offline checks require a device; prior v2 device feedback is not claimed as a v3 check.
- Continue gate: 0 failing automated checks and a browser walk of seeding, ingredient add, duplicate protection, editing and reload by 2026-10-09 America/Phoenix. Publish only after the owner approves the concrete v3 release.
- Browser result and exact app/deployment IDs will be appended after protected staging. Production remains v2.

## Browser walk — protected staging
- App commit: 5dd48401d56a80084c8941236e0918bc0f270257.
- Deployment: dpl_F5i7o5YPrn46S1esN6msW7nSD531, READY, staging.
- Team/project: anubis-quant / personal-grocery-tracker; framework: none; no install step or environment variables.
- Preview: https://personal-grocery-tracker-hy3dkc67e-anubis-quant.vercel.app/ .
- Fresh device showed 12 of 12 starter recipes, with original seven Costco seeds retained.
- Selected Sprouts, clicked Chicken Thigh Lettuce Wraps: 12 ingredients added to Sprouts. Second click: 0 added, 12 existing matches, shopping count stayed 12.
- Confirmed chicken amount 1.5 lb in item details and correct Meat & seafood category.
- Marked the chicken ingredient Have in Pantry; next recipe click skipped that ingredient and kept existing shopping amounts.
- Changed chili beef amount from 2 to 3 lb through the structured editor. Reloaded, reopened Meals and Edit recipe: amount remained 3; recipe count remained 12.
- Search for Pumpkin reduced the collection to 1 of 12 recipes. Selected 2x batch and clicked ingredients: 12 combined shopping rows were added. Item details showed butter 0.75 cup, equivalent to 12 tbsp across cookie and filling.
- No application-origin console errors were observed in this staging walk.
- Screenshot: 2026-10-09_Recipe_Collection_Preview_v1.jpg.
- Gate passed for protected staging. Public release awaits owner approval; production continues to serve v2.
