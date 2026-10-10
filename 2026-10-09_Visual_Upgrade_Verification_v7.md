# V7 visual upgrade — review draft

Date: October 9, 2026, America/Phoenix.
Repository: pokerbrainupgrade-a11y/personal-grocery-tracker.
Release state: prepared locally, not committed to GitHub or publicly deployed. Owner approval is required for the V7 GitHub/Vercel release.

## Result

- Meals is a compact photo gallery with 12 cards per page: 2 columns on phones, 3 from 820px, 4 from 1100px. The 32 regular recipes span pages of 12, 12, and 8.
- Cards provide a food image, readable category label, time, current servings, combine checkbox, and independent Costco and Sprouts quick-add buttons. AIP retains its Core AIP Elimination label.
- Tapping a photo or title opens the full recipe in a native dialog. All ingredients, original wording, full time labels, styles, notes, and numbered instructions are available. Servings update shopping measures proportionally. Invalid servings disable both ingredient buttons.
- Native dialog behavior supplies focus containment and Escape-to-close support; closing returns focus to the recipe gallery. The dialog remains open when adding ingredients.
- Selection survives pagination and filter changes. Search/filter changes return to page one. Empty selections do not take gallery space.
- Buttons have solid-color bevel highlights, lower edges, and ambient shadows. Tab icons have inset badges and stronger SVG strokes. Existing evergreen and cranberry action colors and category colors are retained. No added motion.
- Calendar, editor, and standards remain available below the gallery. Family remains a separate section.

## Images and preservation

Two locally hosted PNG atlases provide 32 distinct AI-generated food views mapped by stable recipe ID. The UI labels them as serving inspiration; they do not change recipe content. Custom recipes have a neutral fallback. Original generated image bytes are copied unchanged. The atlases total 7,483,419 bytes; app installation must finish downloading the offline assets.

Nineteen protected files are byte-identical to the V6 baseline: starter, Healthy, and AIP recipe sources; recipe metadata and quantity/consolidation models; grocery/storage model; receipt import boundary; three Family modules; and all eight original Family JPEGs. No substitution, new ingredient, Family checklist integration, storage-key change, dependency, paid service, or external image tracker was introduced.

## Verification completed

- `npm test`: 57 passed, 0 failed. Existing 54 tests remain covered; three gallery tests were added. The previous full-card UI test was updated to exercise the gallery and recipe dialog.
- Functional control checks cover page traversal of all 32 recipes, search/filter reset, cross-page selection, full original AIP ingredient/instruction display, valid/invalid servings, scaled additions to each store, repeat-safe totals, planned additions, saved-state reload, and Family checklist isolation and persistence.
- Category/action text contrast checks pass. Existing accessible tab click/keyboard navigation checks pass.
- `npm run build`: passed. All 32 service-worker asset paths exist in dist, including both atlases and new modules. Cache version is grocery-v7-photo-grid.
- The exact self-contained review HTML boots successfully with isolated preview storage. Its bundle checks exercise all photo slots across 3 pages, 10 AIP cards, 6 Family cards / 8 original photos, scaled additions to both stores, duplicate-safe quantities, and saved-state reload.
- Manual byte comparison confirms all protected source and Family image files match the baseline.

These tests use Node and a native DOM contract fixture. They do not establish actual browser layout, native focus trapping, installability, network-offline behavior, or physical-phone responsiveness. Native browser/phone visual checks of V7 are pending approval to release a deployment; the current browser cannot open the local draft. The CSS implements phone, tablet, and desktop grids, 48px store buttons, visible focus, and safe-area padding.

## Deployment readiness

Existing static Vercel build settings are retained: framework Other, npm run build, dist, Node 24.x. No install command, environment variable, or new service is needed. Automatic Git deployments remain disabled. Target is the existing personal-grocery-tracker project under anubis-quant Hobby; no Anubis repository changes are included.

After approval: commit the prepared source and image assets to build/grocery-pwa, deploy that exact commit to production, verify the rendered grid, image loading, recipe dialog, both destinations, and reload persistence, then record the commit hash and deployment URL. No production release or external source write occurred during this draft.

Current published application commit (V6): 1a16cbd19e235a171041cd9ca0bf36fcea93a05a.
Current published branch documentation head: 088ca97c6dee4cbcedb8feafebe9bda1460a6350.
V7 commit: pending owner approval.
