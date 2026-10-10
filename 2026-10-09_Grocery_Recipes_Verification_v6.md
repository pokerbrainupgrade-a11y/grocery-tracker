# Grocery Tracker V6 — Healthy Meals, AIP Meals and protein filtering

Scope: 20 owner-supplied recipes in shared Meals; the existing Family section stays separate. Exactly 10 Healthy Meals and 10 AIP Meals recipes are added to the 12 existing regular recipes. No separate AIP tab.

## Local validation

- `npm test`: 54 passed, 0 failed. Tests cover source ingredient/step counts, numbering, metadata, fractions, double servings across every new recipe, packaged sizes, unspecified amounts, store independence, sequential and bulk consolidation, compatible and incompatible measures, idempotent re-additions, calendar repetitions, manual quantity preservation, backup validation, additive upgrades and reload persistence.
- Actual app module exercised through its DOM controls: collection and protein filtering; exactly 10 AIP cards and 10 Healthy cards; scaling while originals remain fixed; combined selection; both destination buttons; repeat clicks; reload and family isolation. This fixture does not claim browser layout verification.
- Original Family source, six cards, eight photographs and self-contained checklists pass existing fidelity and isolation tests. No Family module or photo was edited for this release.
- `npm run build`: successful. All 28 offline entries exist in the build, including the four new modules.
- Core AIP import checked for explicit excluded ingredients. Packaged products retain additive-free / AIP-compliant requirements and still need their actual labels checked when purchased. Original alternatives such as turkey or chicken broth remain alternatives, with no automatic substitution.

## Quantity behavior

Consolidation uses exact normalized product names, preserving distinctions such as AIP-compliant broth versus ordinary broth. Compatible units convert and sum; mixed units stay visible. Re-adding a recipe updates its contribution and does not duplicate it. Different scheduled meal IDs count separately. Manually edited or priced retail quantities stay intact, while accumulated recipe requirements remain visible in Shopping and shared text. Unspecified quantities are never invented. Recipe requirements persist until the row is removed or the same recipe is re-added at revised servings.

## Browser and release verification

App source commit: `1a16cbd19e235a171041cd9ca0bf36fcea93a05a`.
The self-contained V6 review preview boots with 32 regular cards, 6 Family cards, exactly 10 AIP cards under its collection filter and isolated preview storage.
Production deployment was rejected by automatic approval review: the prior GitHub/Vercel approval was scoped to V5, and V6 needs a fresh production release approval. No V6 production deployment was created. The existing V5 production release remains in place. Live verification is pending this approval. Responsive CSS has mobile breakpoints and wrapping for the added filters and labels. The available browser has no supported mobile emulation or viewport resize API; no physical-phone test is claimed. Production evidence will be recorded after deployment.

Deployment target: only `pokerbrainupgrade-a11y/personal-grocery-tracker`, branch `build/grocery-pwa`, project `personal-grocery-tracker` under Anubis Quant Hobby. Git auto-deployment stays disabled. No Anubis repositories, services, credentials, receipt uploads, Family source or Family photos are part of the change.
