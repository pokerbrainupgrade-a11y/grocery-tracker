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

## Production release verification

- Approved by Q on 2026-10-09 America/Phoenix after reviewing V6. The earlier release gate is resolved.
- App source commit: `1a16cbd19e235a171041cd9ca0bf36fcea93a05a`.
- Vercel deployment: `dpl_G86LBZiwCkxHehRvuY49zkUyWnfP`, target production, READY, exact source SHA confirmed, build 3.275 seconds, alias error null.
- Verified URL: https://personal-grocery-tracker.vercel.app/
- Control classification: software. Source modules contain stable recipe constraints; each device’s local storage holds grocery quantities, checklists, custom edits and calendar inputs. No AI judgment, remote runtime data or new service was introduced.
- Release gate dated 2026-10-09: 54/54 functional tests, successful build, 20/20 original recipe texts matching production, READY deployment and reload checks. Passed.

Observed in the production browser:

1. Version 06. Five main tabs retained, including shared Meals and separate Family. Meals contains 32 regular recipes; Collection filters show exactly 10 Healthy Meals cards and 10 AIP Meals cards. Protein Pork returns the carnitas recipe, rather than matching its chicken broth as chicken.
2. Every new original ingredient text and numbered instruction matches the committed source. Canonical production SHA-256 over ordered `[id, originalIngredients, instructions]` tuples: AIP `6704b788fcb6885b589ee549bc8b75036507516b29a8812b1cb47e8fd04a5564`; Healthy `e7d6b752f669b342f893919723693541f4e196c5c514405a91eae3efcea4739c`. These hashes avoid object-key ordering differences in browser transport.
3. Short ribs scaled from 4 to 8 servings: 4 lb ribs, 4 cups broth, 0.5 cup vinegar, 8 garlic cloves and 4 rosemary sprigs; sea salt remained unquantified. Instructions and the original 4-serving ingredient snapshot remained fixed.
4. Short ribs at 8 servings, then lamb at 4, added individually to Sprouts: garlic consolidated to 12 cloves; rosemary retained `4 sprig + 2 tbsp`. Costco remained unchanged. Bulk re-addition of both recipes added zero rows and retained their quantities.
5. The same bulk selection added independently to Costco. Final test-browser lists: Costco 56, Sprouts 37. UI row snapshots for both stores matched exactly after reload. The version upgrade itself had preserved the pre-test counts of Costco 43 and Sprouts 24.
6. Six Family cards remained separate. The original Pie Crust photo and source text were present; the pre-existing first checklist tick survived the upgrade. Checking Hot Water saved only in Pie Crust’s checklist, changed neither store’s row snapshot and remained checked after reload. Family source and all eight photo files additionally passed byte-exact local regression tests.
7. Desktop browser width 1348 px: page width 1348 px, card width 760 px, both store buttons 48 px high, no horizontal overflow. Zero observed app-origin console errors in the captured error log (extension errors excluded). No server monitoring claim is made for this static application.

Responsive CSS has mobile breakpoints and wrapping for the added filters and labels. The available browser has no supported mobile emulation or viewport resize API; a physical-phone layout check remains outstanding. The self-contained review preview separately booted with 32 regular and 6 Family cards and isolated preview storage. Production screenshot: `2026-10-09_Grocery_Recipe_Card_v6.jpg`.

## Walk test for an agent without conversation memory

1. Read README.md and this report. The repository branch is `build/grocery-pwa`; use the app source SHA above for reproducing the deployed code. Run `npm test` and `npm run build` from the repository root. Expect all 54 tests and the static build to pass.
2. Open the verified production URL. Check version 06, shared Meals, AIP and Healthy collection counts and the Protein filter. On a device with earlier user edits, preserve those edits instead of replacing them with the seeded recipe copy.
3. In a dedicated test browser, add the short ribs at 8 servings and lamb at 4 to one store. Confirm the requirements sum, then repeat the additions and reload. Existing retail amounts must stay intact with a visible Recipes need note. Confirm the other store stays independent.
4. Open Family and change a recipe checklist tick. Confirm both ordinary stores remain unchanged and the tick survives reload. Do not edit Family source or images.
5. Report the app commit, deployment ID, test denominator, observed production results and any unsupported device check. Do not conflate a source-level responsive review with a physical-phone test.

Deployment target: only `pokerbrainupgrade-a11y/personal-grocery-tracker`, branch `build/grocery-pwa`, project `personal-grocery-tracker` under Anubis Quant Hobby. Git auto-deployment stays disabled. No Anubis repositories, services, credentials, receipt uploads, Family source or Family photos are part of the change.
